
import { auth } from "@/app/lib/auth";
import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/mongodb";
import Page from "@/app/models/PageModel";
import mongoose from "mongoose";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid page ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const page = await Page.findById(id).lean();

    if (!page) {
      return NextResponse.json(
        { success: false, message: "Page not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: page,
      message: "Page fetched successfully",
    });

  } catch (error) {
    console.error("GET single page error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch page",
      },
      { status: 500 }
    );
  }
}
