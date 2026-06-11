import { NextRequest, NextResponse } from 'next/server'
import { projects as staticProjects } from '@/data/projects'

// In-memory storage for new works
let worksStore: any[] = []

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    // Check both static and dynamic works
    let project = staticProjects.find((p) => p.slug === slug)
    if (!project) {
      project = worksStore.find((p) => p.slug === slug)
    }

    if (!project) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 })
    }

    return NextResponse.json(project, { status: 200 })
  } catch (error) {
    console.error('[API] GET /works/[slug] error:', error)
    return NextResponse.json({ error: 'Failed to fetch work' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const adminPassword = request.headers.get('x-admin-password')
    if (adminPassword !== process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { slug } = await params

    const body = await request.json()
    const { title, description, category, year, images, featured } = body

    // Find and update in dynamic works
    const projectIndex = worksStore.findIndex((p) => p.slug === slug)
    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 })
    }

    const project = worksStore[projectIndex]
    if (title) project.title = title
    if (description) project.description = description
    if (category) project.category = category
    if (year) project.year = year
    if (images) project.images = images
    if (featured !== undefined) project.featured = featured
    project.updatedAt = new Date()

    return NextResponse.json(project, { status: 200 })
  } catch (error) {
    console.error('[API] PUT /works/[slug] error:', error)
    return NextResponse.json({ error: 'Failed to update work' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const adminPassword = request.headers.get('x-admin-password')
    if (adminPassword !== process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { slug } = await params

    const projectIndex = worksStore.findIndex((p) => p.slug === slug)
    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 })
    }

    const deleted = worksStore.splice(projectIndex, 1)[0]
    return NextResponse.json({ success: true, deleted }, { status: 200 })
  } catch (error) {
    console.error('[API] DELETE /works/[slug] error:', error)
    return NextResponse.json({ error: 'Failed to delete work' }, { status: 500 })
  }
}

