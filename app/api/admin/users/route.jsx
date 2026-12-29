import connectDB from "@/configs/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import isAdmin from "@/utils/auth";

export async function GET(req) {
  try {
    await connectDB();

    const auth = isAdmin(req);
    if (!auth.isAdmin) {
      return auth;
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const page = searchParams.get("page") || 1;
    const limit = 4;

    const query = search
      ? {
          $or: [
            { name: { $regex: search } },
            { phone: { $regex: search } },
            { email: { $regex: search } },
          ],
        }
      : {};

    const users = await User.find(query)
      .select("_id name phone role createdAt isVerified")
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await User.countDocuments(query);

    return NextResponse.json({ success: true, users , total }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 },
    );
  }
}
