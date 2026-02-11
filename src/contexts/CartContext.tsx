'use client'

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from 'react'

interface CartItem {
  id?: string | null
  product?:
    | number
    | {
        id: number
        name?: string
        priceInUSD?: number | null
        price?: number
        image?:
          | number
          | {
              url?: string
              filename?: string
              alt?: string
            }
      }
  quantity: number
}

interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
  isLoading: boolean
  error: string | null
  cartId?: string
}

type CartAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_CART'; payload: { items: CartItem[]; cartId?: string } }
  | { type: 'ADD_ITEM'; payload: { productId: string; quantity?: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
  isLoading: false,
  error: null,
}

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload, error: null }

    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }

    case 'LOAD_CART': {
      const items = action.payload.items || []
      const total = items.reduce((sum, item) => {
        const product = typeof item.product === 'object' ? item.product : null
        const price = product?.priceInUSD || product?.price || 0
        return sum + price * item.quantity
      }, 0)
      const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
      return {
        ...state,
        items,
        total,
        itemCount,
        cartId: action.payload.cartId,
        error: null,
      }
    }

    case 'CLEAR_CART':
      return { ...initialState, cartId: state.cartId }

    default:
      return state
  }
}

interface CartContextType extends CartState {
  addToCart: (productId: string, quantity?: number) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  isInCart: (productId: string) => boolean
  getCartItemQuantity: (productId: string) => number
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

interface CartProviderProps {
  children: React.ReactNode
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const refreshCart = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })
      const response = await fetch('/api/cart', { credentials: 'include' })

      if (!response.ok) {
        throw new Error('Failed to load cart')
      }

      const cart = await response.json()

      dispatch({
        type: 'LOAD_CART',
        payload: {
          items: cart.items || [],
          cartId: cart.id,
        },
      })
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error instanceof Error ? error.message : 'Failed to load cart',
      })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  // Load cart on mount
  useEffect(() => {
    refreshCart()
  }, [refreshCart])

  const addToCart = useCallback(
    async (productId: string, quantity = 1) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        dispatch({ type: 'SET_ERROR', payload: null })
        const response = await fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId, quantity }),
          credentials: 'include',
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || 'Failed to add item to cart')
        }

        await refreshCart()
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload:
            error instanceof Error
              ? error.message
              : 'Failed to add item to cart',
        })
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    },
    [refreshCart]
  )

  const removeFromCart = useCallback(
    async (itemId: string) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        dispatch({ type: 'SET_ERROR', payload: null })
        const response = await fetch(`/api/cart?itemId=${itemId}`, {
          method: 'DELETE',
          credentials: 'include',
        })

        if (!response.ok) {
          throw new Error('Failed to remove item from cart')
        }

        await refreshCart()
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload:
            error instanceof Error
              ? error.message
              : 'Failed to remove item from cart',
        })
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    },
    [refreshCart]
  )

  const updateQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      if (quantity <= 0) {
        await removeFromCart(itemId)
        return
      }

      // For now, remove and re-add with new quantity
      // In a full implementation, you'd have a PATCH endpoint
      try {
        await removeFromCart(itemId)
        const item = state.items.find(i => i.id === itemId)
        if (item) {
          const product = typeof item.product === 'object' ? item.product : null
          const productId = product?.id
            ? String(product.id)
            : typeof item.product === 'number'
              ? String(item.product)
              : null
          if (productId) {
            await addToCart(productId, quantity)
          }
        }
      } catch (error) {
        console.error('Failed to update quantity:', error)
      }
    },
    [state.items, removeFromCart, addToCart]
  )

  const clearCart = useCallback(async () => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null })
      // Clear all items one by one
      for (const item of state.items) {
        if (item.id) {
          await removeFromCart(item.id)
        }
      }
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload:
          error instanceof Error ? error.message : 'Failed to clear cart',
      })
    }
  }, [state.items, removeFromCart])

  const isInCart = useCallback(
    (productId: string) => {
      return state.items.some(item => {
        const product = typeof item.product === 'object' ? item.product : null
        const itemProductId = product?.id
          ? String(product.id)
          : typeof item.product === 'number'
            ? String(item.product)
            : null
        return itemProductId === productId
      })
    },
    [state.items]
  )

  const getCartItemQuantity = useCallback(
    (productId: string) => {
      const item = state.items.find(item => {
        const product = typeof item.product === 'object' ? item.product : null
        const itemProductId = product?.id
          ? String(product.id)
          : typeof item.product === 'number'
            ? String(item.product)
            : null
        return itemProductId === productId
      })
      return item ? item.quantity : 0
    },
    [state.items]
  )

  const value: CartContextType = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItemQuantity,
    refreshCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
