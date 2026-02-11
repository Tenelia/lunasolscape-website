import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(request: NextRequest) {
  try {
    const payload = await getPayloadClient()
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '100')
    const page = parseInt(searchParams.get('page') || '1')

    const where: {
      _status?: { equals: string }
      categories?: { contains: string }
      or?: Array<{
        title?: { contains: string }
        description?: { contains: string }
      }>
    } = {
      _status: {
        equals: 'published',
      },
    }

    if (category) {
      where.categories = {
        contains: category,
      }
    }

    if (search) {
      where.or = [
        {
          title: {
            contains: search,
          },
        },
        {
          description: {
            contains: search,
          },
        },
      ]
    }

    const products = await payload.find({
      collection: 'products',
      where,
      limit,
      page,
      depth: 2,
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
