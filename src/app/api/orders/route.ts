import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(request: NextRequest) {
  try {
    const payload = await getPayloadClient()
    const body = await request.json()
    const { cartId, paymentIntentId, shippingAddress } = body

    const cart = await payload.findByID({
      collection: 'carts',
      id: cartId,
      depth: 2,
    })

    if (!cart || !cart.items || cart.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    // Calculate total
    let total = 0
    const items = cart.items.map(item => {
      const product =
        typeof item.product === 'object' && item.product !== null
          ? item.product
          : null
      const productPrice = product?.priceInUSD || 0
      const itemTotal = productPrice * item.quantity
      total += itemTotal
      return {
        product:
          typeof item.product === 'number' ? item.product : product?.id || 0,
        quantity: item.quantity,
        price: productPrice,
      }
    })

    // Create transaction
    const transaction = await payload.create({
      collection: 'transactions',
      data: {
        paymentMethod: 'stripe',
        stripe: {
          paymentIntentID: paymentIntentId,
        },
        amount: total,
        status: 'succeeded',
      },
    })

    // Create order
    const order = await payload.create({
      collection: 'orders',
      data: {
        customer: cart.customer || undefined,
        items,
        amount: total,
        status: 'processing',
        transactions: [transaction.id],
        shippingAddress: shippingAddress || {},
      },
    })

    // Clear cart
    await payload.update({
      collection: 'carts',
      id: cartId,
      data: {
        items: [],
      },
    })

    return NextResponse.json(order)
  } catch (error) {
    // Log error for debugging (in production, use proper logging service)
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('Error creating order:', error)
    }
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
