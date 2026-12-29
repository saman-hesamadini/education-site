// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import connectDB from "@/configs/db";
// import User from "@/models/User";

// export async function POST() {
//   const cookieStore = await cookies();

//   try {
//     const refreshToken = cookieStore.get("refreshToken")?.value;

//     if (!refreshToken) {
//       return NextResponse.json(
//         { success: false, message: "Refresh token not provided" },
//         { status: 401 },
//       );
//     }

//     // Validation RefreshToken ****************************************
//     let payload;
//     try {
//       payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
//     } catch (err) {
//       // اگر توکن نامعتبر یا منقضی بود، کوکی رو پاک کن
//       cookieStore.delete("refreshToken", { path: "/" });
//       cookieStore.delete("accessToken", { path: "/" });
//       return NextResponse.json(
//         { success: false, message: "Invalid or expired refresh token" },
//         { status: 401 },
//       );
//     }

//     await connectDB();

//     const user = await User.findById(payload.userId);
//     if (!user) {
//       cookieStore.delete("refreshToken", { path: "/" });
//       cookieStore.delete("accessToken", { path: "/" });
//       return NextResponse.json(
//         { success: false, message: "User not found" },
//         { status: 404 },
//       );
//     }

//     // Generate New AccessToken ********************************************

//     const newAccessToken = jwt.sign(
//       {
//         userId: user._id,
//         phone: user.phone,
//         role: user.role,
//       },
//       process.env.ACCESS_TOKEN_SECRET,
//       { expiresIn: "15m" },
//     );

//     const response = NextResponse.json({
//       success: true,
//       message: "accessToken Refreshed Successfully",
//       user: {
//         userId: user._id.toString(),
//         phone: user.phone,
//         role: user.role || "user",
//       },
//     });

//     // Set New AccessToken
//     response.cookies.set("accessToken", newAccessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 15 * 60, // 15 دقیقه
//       path: "/",
//     });

//     return response;
//   } catch (err) {
//     cookieStore.delete("refreshToken", { path: "/" });
//     cookieStore.delete("accessToken", { path: "/" });
//     return NextResponse.json(
//       { success: false, message: "Server Error" },
//       { status: 500 },
//     );
//   }
// }

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/configs/db";
import User from "@/models/User";

export async function POST() {
  const cookieStore = await cookies();

  try {
    const refreshToken = cookieStore.get("refreshToken")?.value;

    // 1. بررسی وجود Refresh Token
    if (!refreshToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Refresh token not provided",
        },
        { status: 401 },
      );
    }

    // 2. بررسی معتبر بودن Refresh Token
    let payload;

    try {
      payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (err) {
      console.log("Refresh token invalid:", err.message);

      cookieStore.delete("refreshToken");
      cookieStore.delete("accessToken");

      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired refresh token",
        },
        { status: 401 },
      );
    }

    // 3. اتصال به دیتابیس
    await connectDB();

    // 4. پیدا کردن کاربر
    const user = await User.findById(payload.userId);

    if (!user) {
      cookieStore.delete("refreshToken");
      cookieStore.delete("accessToken");

      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 },
      );
    }

    // 5. بررسی اینکه Refresh Token موجود در Cookie
    //    همان Refresh Token ذخیره‌شده برای User باشد
    if (!user.refreshToken || user.refreshToken !== refreshToken) {
      cookieStore.delete("refreshToken");
      cookieStore.delete("accessToken");

      return NextResponse.json(
        {
          success: false,
          message: "Refresh token is not valid",
        },
        { status: 401 },
      );
    }

    // 6. ساخت Access Token جدید
    const newAccessToken = jwt.sign(
      {
        userId: user._id.toString(),
        phone: user.phone,
        role: user.role,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "15m",
      },
    );

    // 7. ساخت Response
    const response = NextResponse.json({
      success: true,
      message: "Access token refreshed successfully",
      user: {
        userId: user._id.toString(),
        name: user.name || "",
        phone: user.phone,
        role: user.role || "user",
      },
    });

    // 8. ذخیره Access Token جدید
    response.cookies.set("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60,
      path: "/",
    });

    return response;
  } catch (err) {
    console.log("Refresh token server error:", err.message);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 },
    );
  }
}
