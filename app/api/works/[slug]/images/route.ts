import { NextRequest, NextResponse } from 'next/server'

// In-memory storage for works
let worksStore: any[] = []

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const adminPassword = request.headers.get('x-admin-password')
    if (adminPassword !== process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { slug } = await params

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const projectIndex = worksStore.findIndex((p) => p.slug === slug)
    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Convert to base64 for storage
    const base64 = buffer.toString('base64')
    const imageData = {
      url: `data:${file.type};base64,${base64}`,
      uploadedAt: new Date(),
    }

    worksStore[projectIndex].images.push(imageData)

    return NextResponse.json(
      { success: true, image: imageData, images: worksStore[projectIndex].images },
      { status: 201 }
    )
  } catch (error) {
    console.error('[API] POST /works/[slug]/images error:', error)
    return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 })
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

    const body = await request.json()
    const { imageUrl } = body

    if (!imageUrl) {
      return NextResponse.json({ error: 'Image URL required' }, { status: 400 })
    }

    const projectIndex = worksStore.findIndex((p) => p.slug === slug)
    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 })
    }

    worksStore[projectIndex].images = worksStore[projectIndex].images.filter(
      (img: any) => img.url !== imageUrl
    )

    return NextResponse.json(
      { success: true, images: worksStore[projectIndex].images },
      { status: 200 }
    )
  } catch (error) {
    console.error('[API] DELETE /works/[slug]/images error:', error)
    return NextResponse.json({ error: 'Failed to delete image' }, { status: 500 })
  }
}
