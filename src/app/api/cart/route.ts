import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    const payload = await getPayloadClient()
    const cookieStore = await cookies()
    const cartId = cookieStore.get('cart-id')?.value

    if (!cartId) {
      return NextResponse.json({ items: [], total: 0, id: null })
    }

    try {
      const cart = await payload.findByID({
        collection: 'carts',
        id: cartId,
        depth: 2,
      })

      return NextResponse.json(cart)
    } catch {
      // Cart not found, return empty cart
      return NextResponse.json({ items: [], total: 0, id: null })
    }
  } catch {
    return NextResponse.json({ items: [], total: 0, id: null }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const payload = await getPayloadClient()
    const body = await request.json()
    const { productId, quantity = 1 } = body

    const cookieStore = await cookies()
    let cartId = cookieStore.get('cart-id')?.value

    // Validate productId
    if (!productId || typeof productId !== 'string') {
      return NextResponse.json({ error: 'Invalid product ID' }, { status: 400 })
    }

    // Get product to validate it exists
    try {
      await payload.findByID({
        collection: 'products',
        id: productId,
      })
    } catch {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    // Create cart if it doesn't exist
    if (!cartId) {
      const newCart = await payload.create({
        collection: 'carts',
        data: {
          items: [],
        },
      })
      cartId = String(newCart.id)
      const response = NextResponse.json(newCart)
      response.cookies.set('cart-id', cartId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 days
      })
      return response
    }

    // Get cart
    let cart
    try {
      cart = await payload.findByID({
        collection: 'carts',
        id: cartId,
      })
    } catch {
      // Cart not found, create new one
      const newCart = await payload.create({
        collection: 'carts',
        data: {
          items: [],
        },
      })
      cartId = String(newCart.id)
      cart = newCart
    }

    // Add item to cart
    const existingItemIndex = (cart.items || []).findIndex(
      (item: { product?: number | { id: number }; id?: string | null }) => {
        const itemProductId =
          typeof item.product === 'number'
            ? String(item.product)
            : typeof item.product === 'object' && item.product?.id
              ? String(item.product.id)
              : null
        return itemProductId === productId
      }
    )

    const updatedItems = [...(cart.items || [])]

    if (existingItemIndex >= 0) {
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        quantity: (updatedItems[existingItemIndex].quantity || 0) + quantity,
      }
    } else {
      updatedItems.push({
        product: parseInt(productId, 10),
        quantity,
      })
    }

    const updatedCart = await payload.update({
      collection: 'carts',
      id: cartId,
      data: {
        items: updatedItems,
      },
      depth: 2,
    })

    const response = NextResponse.json(updatedCart)
    if (cartId) {
      response.cookies.set('cart-id', cartId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 days
      })
    }
    return response
  } catch {
    return NextResponse.json(
      { error: 'Failed to update cart' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const payload = await getPayloadClient()
    const { searchParams } = new URL(request.url)
    const itemId = searchParams.get('itemId')

    const cookieStore = await cookies()
    const cartId = cookieStore.get('cart-id')?.value

    if (!cartId) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 })
    }

    const cart = await payload.findByID({
      collection: 'carts',
      id: cartId,
    })

    const updatedItems = (cart.items || []).filter(item => {
      // If itemId is provided, match by ID, otherwise remove all
      if (itemId) {
        return item.id !== itemId
      }
      return false // Remove all if no itemId specified
    })

    const updatedCart = await payload.update({
      collection: 'carts',
      id: cartId,
      data: {
        items: updatedItems,
      },
      depth: 2,
    })

    return NextResponse.json(updatedCart)
  } catch {
    return NextResponse.json(
      { error: 'Failed to remove item' },
      { status: 500 }
    )
  }
}
