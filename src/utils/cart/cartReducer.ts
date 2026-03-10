import type { CartAction, CartState } from './cartTypes'

export const EMPTY_CART: CartState = { linesById: {} }

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const qty = Math.max(1, action.quantity ?? 1)
      const existing = state.linesById[action.product.id]
      const nextQty = (existing?.quantity ?? 0) + qty
      return {
        ...state,
        linesById: {
          ...state.linesById,
          [action.product.id]: { product: action.product, quantity: nextQty },
        },
      }
    }
    case 'REMOVE': {
      const { [action.productId]: _, ...rest } = state.linesById
      return { ...state, linesById: rest }
    }
    case 'SET_QTY': {
      const quantity = Math.max(1, Math.min(99, action.quantity))
      const line = state.linesById[action.productId]
      if (!line) return state
      return {
        ...state,
        linesById: {
          ...state.linesById,
          [action.productId]: { ...line, quantity },
        },
      }
    }
    case 'CLEAR':
      return EMPTY_CART
    default:
      return state
  }
}


