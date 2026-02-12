/**
 * Zod validation schemas for API input validation
 * Reference: https://zod.dev
 *
 * These schemas provide runtime type checking and validation
 * to prevent malicious or malformed input from reaching the application.
 */

import { z } from 'zod'

// Cart-related schemas
export const addToCartSchema = z.object({
  productId: z
    .string()
    .min(1, 'Product ID is required')
    .max(50, 'Product ID too long'),
  quantity: z
    .number()
    .int('Quantity must be a whole number')
    .positive('Quantity must be positive')
    .max(100, 'Maximum quantity is 100'),
})

export const updateCartItemSchema = z.object({
  productId: z.string().min(1).max(50),
  quantity: z.number().int().min(0).max(100),
})

export const removeFromCartSchema = z.object({
  productId: z.string().min(1).max(50),
})

// Order-related schemas
export const orderItemSchema = z.object({
  productId: z.string().min(1).max(50),
  quantity: z.number().int().positive().max(100),
})

export const createOrderSchema = z.object({
  items: z
    .array(orderItemSchema)
    .min(1, 'Order must have at least one item')
    .max(50, 'Maximum 50 items per order'),
  paymentIntentId: z.string().optional(),
  shippingAddress: z
    .object({
      name: z.string().min(1).max(100),
      street: z.string().min(1).max(200),
      city: z.string().min(1).max(100),
      state: z.string().min(1).max(100),
      postalCode: z.string().min(1).max(20),
      country: z.string().min(2).max(2),
    })
    .optional(),
})

// Payment-related schemas
export const createPaymentIntentSchema = z.object({
  amount: z
    .number()
    .int('Amount must be in cents')
    .positive('Amount must be positive')
    .max(99999999, 'Amount exceeds maximum'),
  currency: z.string().length(3).default('usd'),
})

// User/Auth-related schemas (for future use)
export const emailSchema = z.string().email('Invalid email address').max(254)

export const userIdSchema = z
  .string()
  .min(1, 'User ID is required')
  .max(50, 'User ID too long')

// Webhook schemas
export const stripeWebhookSchema = z.object({
  id: z.string().startsWith('evt_'),
  type: z.string().min(1),
  data: z.object({
    object: z.record(z.unknown()),
  }),
})

// Helper function to validate request body
export async function validateRequestBody<T>(
  request: Request,
  schema: z.ZodSchema<T>
): Promise<{ success: true; data: T } | { success: false; error: z.ZodError }> {
  try {
    const body = await request.json()
    const data = schema.parse(body)
    return { success: true, data }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error }
    }
    throw error
  }
}

// Type exports for use in API routes
export type AddToCartInput = z.infer<typeof addToCartSchema>
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>
export type RemoveFromCartInput = z.infer<typeof removeFromCartSchema>
export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type CreatePaymentIntentInput = z.infer<typeof createPaymentIntentSchema>
