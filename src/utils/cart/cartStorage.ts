import type { CartState } from './cartTypes'
import { EMPTY_CART } from './cartReducer'

const STORAGE_KEY = 'amazon_clone_cart_v1'

export function loadCart(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_CART
    const parsed = JSON.parse(raw) as CartState
    if (!parsed || typeof parsed !== 'object' || !parsed.linesById) return EMPTY_CART
    return parsed
  } catch {
    return EMPTY_CART
  }
}

export function saveCart(state: CartState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore write errors (private mode, quota, etc.)
  }
}


