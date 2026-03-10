import type { CartLine, CartState } from './cartTypes'

export function selectCartLines(state: CartState): CartLine[] {
  return Object.values(state.linesById)
}

export function selectCartCount(state: CartState): number {
  return selectCartLines(state).reduce((sum, line) => sum + line.quantity, 0)
}

export function selectCartSubtotal(state: CartState): number {
  return selectCartLines(state).reduce(
    (sum, line) => sum + line.quantity * line.product.price,
    0,
  )
}


