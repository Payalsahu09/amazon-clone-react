import type { Product } from '../products/types'

export type CartLine = {
  product: Product
  quantity: number
}

export type CartState = {
  linesById: Record<string, CartLine>
}

export type CartAction =
  | { type: 'ADD'; product: Product; quantity?: number }
  | { type: 'REMOVE'; productId: string }
  | { type: 'SET_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR' }


