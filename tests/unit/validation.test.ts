/**
 * API Input Validation Tests
 *
 * Tests the Zod validation schemas for API security
 */

import { describe, it, expect } from 'vitest'
import {
  addToCartSchema,
  createOrderSchema,
  updateCartItemSchema,
  removeFromCartSchema,
  createPaymentIntentSchema,
  validateRequestBody,
} from '@/lib/validation/schemas'
import { z } from 'zod'

describe('Validation Schemas', () => {
  describe('addToCartSchema', () => {
    it('validates correct input', () => {
      const validInput = { productId: '123', quantity: 2 }
      const result = addToCartSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })

    it('rejects empty productId', () => {
      const invalidInput = { productId: '', quantity: 2 }
      const result = addToCartSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects negative quantity', () => {
      const invalidInput = { productId: '123', quantity: -1 }
      const result = addToCartSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects quantity over 100', () => {
      const invalidInput = { productId: '123', quantity: 101 }
      const result = addToCartSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects non-integer quantity', () => {
      const invalidInput = { productId: '123', quantity: 2.5 }
      const result = addToCartSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects productId over 50 characters', () => {
      const invalidInput = { productId: 'a'.repeat(51), quantity: 1 }
      const result = addToCartSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })
  })

  describe('updateCartItemSchema', () => {
    it('allows quantity of 0 (for removal)', () => {
      const validInput = { productId: '123', quantity: 0 }
      const result = updateCartItemSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })
  })

  describe('removeFromCartSchema', () => {
    it('validates productId only', () => {
      const validInput = { productId: '123' }
      const result = removeFromCartSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })
  })

  describe('createOrderSchema', () => {
    it('validates order with items', () => {
      const validInput = {
        items: [
          { productId: '123', quantity: 2 },
          { productId: '456', quantity: 1 },
        ],
      }
      const result = createOrderSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })

    it('rejects empty items array', () => {
      const invalidInput = { items: [] }
      const result = createOrderSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects more than 50 items', () => {
      const invalidInput = {
        items: Array(51)
          .fill(null)
          .map((_, i) => ({ productId: `${i}`, quantity: 1 })),
      }
      const result = createOrderSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('validates optional shipping address', () => {
      const validInput = {
        items: [{ productId: '123', quantity: 1 }],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main St',
          city: 'Anytown',
          state: 'CA',
          postalCode: '12345',
          country: 'US',
        },
      }
      const result = createOrderSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })

    it('rejects invalid country code length', () => {
      const invalidInput = {
        items: [{ productId: '123', quantity: 1 }],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main St',
          city: 'Anytown',
          state: 'CA',
          postalCode: '12345',
          country: 'USA', // Should be 2 characters
        },
      }
      const result = createOrderSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })
  })

  describe('createPaymentIntentSchema', () => {
    it('validates amount in cents', () => {
      const validInput = { amount: 1000, currency: 'usd' }
      const result = createPaymentIntentSchema.safeParse(validInput)
      expect(result.success).toBe(true)
    })

    it('rejects negative amount', () => {
      const invalidInput = { amount: -100 }
      const result = createPaymentIntentSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects non-integer amount', () => {
      const invalidInput = { amount: 10.5 }
      const result = createPaymentIntentSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('rejects excessive amount', () => {
      const invalidInput = { amount: 100000000 }
      const result = createPaymentIntentSchema.safeParse(invalidInput)
      expect(result.success).toBe(false)
    })

    it('defaults currency to usd', () => {
      const input = { amount: 1000 }
      const result = createPaymentIntentSchema.parse(input)
      expect(result.currency).toBe('usd')
    })
  })

  describe('validateRequestBody helper', () => {
    it('returns success with parsed data for valid input', async () => {
      const mockRequest = {
        json: async () => ({ productId: '123', quantity: 2 }),
      } as Request

      const result = await validateRequestBody(mockRequest, addToCartSchema)
      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toEqual({ productId: '123', quantity: 2 })
      }
    })

    it('returns error for invalid input', async () => {
      const mockRequest = {
        json: async () => ({ productId: '', quantity: -1 }),
      } as Request

      const result = await validateRequestBody(mockRequest, addToCartSchema)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error).toBeInstanceOf(z.ZodError)
      }
    })
  })
})
