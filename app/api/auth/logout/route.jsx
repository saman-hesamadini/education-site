import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/configs/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();

  try {
    const refreshToken = cookieStore.get("refreshToken")?.value;

    let userId = null;

    if (refreshToken) {
      try {
        const payload = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRET,
        );
        userId = payload.userId;
      } catch (err) {
        // توکن نامعتبر یا منقضی → مشکلی نیست، فقط کوکی را پاک می‌کنیم
        console.log("Refresh token invalid during logout:", err.message);
      }
    }

    if (userId) {
      try {
        await connectDB();
        
        await User.findByIdAndUpdate(userId, {
          $unset: { refreshToken: "" },
        });
      } catch (err) {
        console.log("Failed to unset refreshToken in DB:", err.message);
      }
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "logout successfully",
      },
      { status: 200 },
    );

    const cookieOptions = {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    };

    response.cookies.delete("refreshToken", cookieOptions);
    response.cookies.delete("accessToken", cookieOptions);

    return response;
    
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 },
    );
  }
}
