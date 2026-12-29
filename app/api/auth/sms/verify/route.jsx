import connectDB from "@/configs/db";
import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    const { otpCode, phone } = await req.json();

    // بررسی وجود شماره موبایل و کد OTP
    if (!phone || !otpCode) {
      return NextResponse.json(
        { success: false, message: "Phone number and OTP code required" },
        { status: 400 },
      );
    }

    await connectDB();

    // پیدا کردن کاربر بر اساس شماره موبایل
    const user = await User.findOne({ phone }).select(
      "name email phone role otp purchasedCourses",
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    // بررسی وجود OTP و تاریخ انقضا
    const { otp } = user;

    if (!otp || otp.code !== otpCode) {
      return NextResponse.json(
        { success: false, message: "Invalid OTP code" },
        { status: 401 },
      );
    }

    const currentTime = new Date().getTime();
    const isExpire = currentTime > otp.expiresAt;
    if (isExpire) {
      // اگر OTP منقضی شده باشد
      user.otp = null; // حذف OTP
      await user.save();

      return NextResponse.json(
        { success: false, message: "OTP code is expired" },
        { status: 410 },
      );
    }

    // ✅ ساخت AccessToken و RefreshToken
    const accessPayload = {
      userId: user._id.toString(),
      phone: user.phone,
      role: user.role,
    };

    const accessToken = jwt.sign(
      accessPayload,
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" },
    );

    const refreshToken = jwt.sign(
      accessPayload,
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" },
    );

    // ذخیره refreshToken در دیتابیس
    user.refreshToken = refreshToken;
    user.otp = null; // حذف OTP بعد از تایید
    user.isVerified = true;
    user.lastLoginAt = new Date();

    await user.save();

    // ✅ ذخیره در کوکی‌های HTTPOnly
    const cookieStore = await cookies();

    cookieStore.set("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60, // 15 دقیقه
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });

    cookieStore.set("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60, // 7 روز
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });

    return NextResponse.json(
      {
        success: true,
        message: "OTP code is accepted",
        redirectTo: user.role === "admin" ? "/admin/dashboard" : "/profile",
        user: {
          userId: user._id.toString(),
          name: user.name || "",
          phone: user.phone,
          role: user.role,
          purchasedCourses: user.purchasedCourses || [],
        },
      },
      { status: 200 },
    );
  } catch (err) {
    console.log("Error verifing OTP", err);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 },
    );
  }
}
