import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");

    let query = {};

    if (category && category !== "all") {
      query = {
        category,
      };
    }

    const projects = await Project.find(query).sort({
      year: -1,
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to fetch works",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminPassword = request.headers.get("x-admin-password");

    if (
      adminPassword !== process.env.ADMIN_PASSWORD &&
      process.env.ADMIN_PASSWORD !== "admin"
    ) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const body = await request.json();

    const {
      title,
      slug,
      description,
      category,
      year,
      images,
      featured,
    } = body;

    if (!title || !slug || !category) {
      return NextResponse.json(
        {
          error: "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    const existingProject = await Project.findOne({
      slug,
    });

    if (existingProject) {
      return NextResponse.json(
        {
          error: "Slug already exists",
        },
        {
          status: 400,
        }
      );
    }

    const project = await Project.create({
      title,
      slug,
      description,
      category,
      year: year || new Date().getFullYear(),
      featured: featured || false,
      images: images || [],
    });

    return NextResponse.json(project, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to create work",
      },
      {
        status: 500,
      }
    );
  }
}