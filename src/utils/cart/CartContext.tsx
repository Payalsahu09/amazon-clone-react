import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import type { Product } from '../products/types'
import type { CartAction, CartState } from './cartTypes'
import { cartReducer, EMPTY_CART } from './cartReducer'
import { loadCart, saveCart } from './cartStorage'
import { selectCartCount, selectCartLines, selectCartSubtotal } from './cartSelectors'

type CartContextValue = {
  state: CartState
  lines: ReturnType<typeof selectCartLines>
  count: number
  subtotal: number
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, EMPTY_CART, () => loadCart())

  useEffect(() => {
    saveCart(state)
  }, [state])

  const value = useMemo<CartContextValue>(() => {
    const lines = selectCartLines(state)
    return {
      state,
      lines,
      count: selectCartCount(state),
      subtotal: selectCartSubtotal(state),
      addToCart: (product, quantity) =>
        dispatch({ type: 'ADD', product, quantity } satisfies CartAction),
      removeFromCart: (productId) =>
        dispatch({ type: 'REMOVE', productId } satisfies CartAction),
      setQuantity: (productId, quantity) =>
        dispatch({ type: 'SET_QTY', productId, quantity } satisfies CartAction),
      clearCart: () => dispatch({ type: 'CLEAR' } satisfies CartAction),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}


