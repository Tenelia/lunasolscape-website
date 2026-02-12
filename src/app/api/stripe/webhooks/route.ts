import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import Stripe from 'stripe'

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not set')
  }
  return new Stripe(key, { apiVersion: '2025-08-27.basil' })
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    const stripe = getStripe()
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOKS_SIGNING_SECRET || ''
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const payload = await getPayloadClient()

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent

        // Find transaction by payment intent ID
        const transactions = await payload.find({
          collection: 'transactions',
          where: {
            paymentIntent: {
              equals: paymentIntent.id,
            },
          },
        })

        if (transactions.docs.length > 0) {
          const transaction = transactions.docs[0]

          // Update transaction status
          await payload.update({
            collection: 'transactions',
            id: transaction.id,
            data: {
              status: 'succeeded',
            },
          })

          // Update order status
          const orders = await payload.find({
            collection: 'orders',
            where: {
              transaction: {
                equals: transaction.id,
              },
            },
          })

          if (orders.docs.length > 0) {
            await payload.update({
              collection: 'orders',
              id: orders.docs[0].id,
              data: {
                status: 'processing',
              },
            })
          }
        }
        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent

        const transactions = await payload.find({
          collection: 'transactions',
          where: {
            paymentIntent: {
              equals: paymentIntent.id,
            },
          },
        })

        if (transactions.docs.length > 0) {
          await payload.update({
            collection: 'transactions',
            id: transactions.docs[0].id,
            data: {
              status: 'failed',
            },
          })
        }
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    // Log error for debugging (in production, use proper logging service)
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('Error processing webhook:', error)
    }
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
