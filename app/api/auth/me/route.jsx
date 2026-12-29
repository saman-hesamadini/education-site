import connectDB from "@/configs/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { success: false, message: "Access token not provided" },
        { status: 401 },
      );
    }

    let payload;
    try {
      payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
      return NextResponse.json(
        { success: false, message: "Invalid or expired access token" },
        { status: 401 },
      );
    }

    const user = await User.findById(payload.userId)
      .select("name phone email role createdAt purchasedCourses")
    //   .populate("purchasedCourses", "title slug thumbnail")
      .lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, user });
  } catch (err) {
    console.log(err.message);
    
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 },
    );
  }
}
