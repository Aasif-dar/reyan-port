import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/models/Project";

export async function GET(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  }
) {
  try {
    await connectDB();

    const { slug } = await params;

    const searchParams = req.nextUrl.searchParams;

    const page = Number(
      searchParams.get("page") || 1
    );

    const limit = Number(
      searchParams.get("limit") || 8
    );

    const project = await Project.findOne({
      slug,
    });

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          message: "Project not found",
        },
        { status: 404 }
      );
    }

    const totalImages = project.gallery.length;

    const start = (page - 1) * limit;

    const images = project.gallery.slice(
      start,
      start + limit
    );

    return NextResponse.json({
      success: true,

      project: {
        title: project.title,
        slug: project.slug,
      },

      pagination: {
        page,
        limit,
        totalImages,
        totalPages: Math.ceil(
          totalImages / limit
        ),
      },

      data: images,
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