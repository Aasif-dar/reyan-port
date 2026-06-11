
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/models/Project";

export async function GET() {
  try {
    await connectDB();

    const projects = await Project.find()
      .select(
        "slug title description featured year createdAt"
      )
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      total: projects.length,
      data: projects,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}