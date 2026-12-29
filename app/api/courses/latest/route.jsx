import { NextResponse } from "next/server";
import Course from "@/models/Course";
import connectDB from "@/configs/db";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit")) || 8;

    const courses = await Course.find({ status: "published" })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select(
        "title slug studentsCount shortDescription thumbnail price discountPrice isFree level",
      )
      .lean();

    return NextResponse.json({ courses });
  } catch (err) {
    console.error("Error fetching latest courses:", err);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}
