// import connectDB from "@/configs/db";
// import User from "@/models/User";
// import axios from "axios";
// import { NextResponse } from "next/server";

// // تابع اعتبارسنجی شماره موبایل
// const isValidPhoneNumber = (phone) => /^09\d{9}$/.test(phone);

// export async function POST(req) {
//   try {
//     const { phone } = await req.json();

//     // اعتبارسنجی شماره موبایل
//     if (!phone) {
//       return NextResponse.json(
//         { success: false, message: "Phone number is required" },
//         { status: 400 },
//       );
//     }

//     if (!isValidPhoneNumber(phone)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid phone number format" },
//         { status: 400 },
//       );
//     }

//     await connectDB();

//     const user = await User.findOne({ phone });

//     if (user && user.otp.expiresAt > new Date()) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "OTP already sent. Please wait before requesting again.",
//         },
//         { status: 429 },
//       );
//     }

//     // تولید OTP جدید
//     //const otpCode = Math.floor(Math.random() * 90000 + 10000);
//     const otpCode = Math.floor(Math.random() * 90000) + 10000;
//     const expiresAt = new Date().getTime() + 120 * 1000; // OTP بعد از 120 ثانیه منقضی می‌شود

//     // ارسال OTP از طریق ippanel
//     const response = await axios.post(
//       "https://rest.payamak-panel.com/api/SendSMS/BaseServiceNumber",
//       {
//         bodyId: process.env.IPPANEL_PATTERN,
//         to: phone,
//         text: otpCode,
//         username: process.env.IPPANEL_USER,
//         password: process.env.IPPANEL_PASS,
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//           Authorization:
//             process.env.MELIPAYAMAK_TOKEN || process.env.IPPANEL_PASS,
//         },
//       },
//     );
//     console.log("MeliPayamak HTTP Status:", response.status);
//     console.log("MeliPayamak Response:", response.data);

//     if (response.status === 200) {
//       // ذخیره OTP در مدل User
//       if (user) {
//         ((user.otp.code = String(otpCode)),
//           (user.otp.expiresAt = new Date(expiresAt)));
//         await user.save();
//       } else {
//         // اگر کاربر جدید باشد
//         await User.create({
//           phone,
//           otp: { code: String(otpCode), expiresAt: new Date(expiresAt) },
//         });
//       }

//       return NextResponse.json(
//         { success: true, message: "OTP sent successfully" },
//         { status: 200 },
//       );
//     } else {
//       return NextResponse.json(
//         { success: false, message: "Failed to send OTP" },
//         { status: 500 },
//       );
//     }
//   } catch (err) {
//     console.error("MeliPayamak Error Response:", err.response?.data);
//     console.error("Error sending OTP:", err);
//     return NextResponse.json(
//       { success: false, message: "Server error" },
//       { status: 500 },
//     );
//   }
// }

import connectDB from "@/configs/db";
import User from "@/models/User";
import axios from "axios";
import { NextResponse } from "next/server";

// اعتبارسنجی شماره موبایل
const isValidPhoneNumber = (phone) => /^09\d{9}$/.test(phone);

export async function POST(req) {
  try {
    const { phone } = await req.json();

    // بررسی شماره موبایل
    if (!phone) {
      return NextResponse.json(
        { success: false, message: "Phone number is required" },
        { status: 400 },
      );
    }

    if (!isValidPhoneNumber(phone)) {
      return NextResponse.json(
        { success: false, message: "Invalid phone number format" },
        { status: 400 },
      );
    }

    // بررسی تنظیمات ملی‌پیامک
    const { IPPANEL_USER, IPPANEL_PASS, IPPANEL_PATTERN } = process.env;

    if (!IPPANEL_USER || !IPPANEL_PASS || !IPPANEL_PATTERN) {
      console.error("MeliPayamak environment variables are missing");

      return NextResponse.json(
        { success: false, message: "SMS service configuration error" },
        { status: 500 },
      );
    }

    await connectDB();

    // پیدا کردن کاربر
    const user = await User.findOne({ phone });

    // جلوگیری از ارسال مجدد OTP قبل از پایان اعتبار قبلی
    if (user?.otp?.expiresAt && new Date(user.otp.expiresAt) > new Date()) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP already sent. Please wait before requesting again.",
        },
        { status: 429 },
      );
    }

    // تولید کد پنج رقمی
    const otpCode = Math.floor(Math.random() * 90000) + 10000;

    // زمان انقضای کد: 120 ثانیه
    const expiresAt = new Date(Date.now() + 120 * 1000);

    // ارسال پیامک از طریق ملی‌پیامک
    const response = await axios.post(
      "https://rest.payamak-panel.com/api/SendSMS/BaseServiceNumber",
      {
        bodyId: IPPANEL_PATTERN,
        to: phone,
        text: String(otpCode),
        username: IPPANEL_USER,
        password: IPPANEL_PASS,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      },
    );

    // بررسی پاسخ واقعی ملی‌پیامک
    console.log("MeliPayamak HTTP Status:", response.status);
    console.log("MeliPayamak Response:", response.data);

    const smsResult = response.data;
    const isSmsSent =
      response.status === 200 && Number(smsResult?.RetStatus) === 1;

    // اگر ملی‌پیامک ارسال را تأیید نکرد
    if (!isSmsSent) {
      console.error("MeliPayamak SMS failed:", smsResult);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to send verification code",
        },
        { status: 502 },
      );
    }

    // ذخیره OTP فقط پس از تأیید موفقیت ارسال
    if (user) {
      user.otp.code = String(otpCode);
      user.otp.expiresAt = expiresAt;

      await user.save();
    } else {
      await User.create({
        phone,
        otp: {
          code: String(otpCode),
          expiresAt,
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "OTP sent successfully",
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("Error sending OTP:", {
      message: err.message,
      status: err.response?.status,
      response: err.response?.data,
    });

    return NextResponse.json(
      {
        success: false,
        message: "Server error while sending verification code",
      },
      { status: 500 },
    );
  }
}
