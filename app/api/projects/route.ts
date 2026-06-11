import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/models/Project";

// Create Project
export async function POST(req: Request) {
  try {
    await connectDB();

    const {
      slug,
      title,
      thumbnail,
      description,
      gallery,
      year,
      featured,
    } = await req.json();

    if (!slug || !title || !thumbnail || !year) {
      return NextResponse.json(
        {
          success: false,
          message: "slug, title, thumbnail and year are required",
        },
        { status: 400 }
      );
    }

    const existingProject = await Project.findOne({
      slug: slug.toLowerCase(),
    });

    if (existingProject) {
      return NextResponse.json(
        {
          success: false,
          message: "Project with this slug already exists",
        },
        { status: 409 }
      );
    }

    const project = await Project.create({
      slug,
      title,
      thumbnail,
      description,
      gallery,
      year,
      featured,
    });

    return NextResponse.json(
      {
        success: true,
        data: project,
      },
      { status: 201 }
    );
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

// Get All Projects
export async function GET() {
  try {
    await connectDB();

    const projects = await Project.find()
      .sort({
        featured: -1,
        year: -1,
        createdAt: -1,
      })
      .lean();

    return NextResponse.json(
      {
        success: true,
        count: projects.length,
        data: projects,
      },
      { status: 200 }
    );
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

