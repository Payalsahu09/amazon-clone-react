import { Link } from 'react-router-dom'
import QuantitySelect from '../../components/Cart/QuantitySelect'
import { useCart } from '../../utils/cart/CartContext'

export default function CartPage() {
  const { lines, subtotal, setQuantity, removeFromCart, clearCart } = useCart()

  return (
    <div className="container section">
      <div className="cartLayout">
        <section className="cartMain" aria-label="Shopping cart">
          <div className="cartHeader">
            <h1 className="cartTitle">Shopping Cart</h1>
            {lines.length ? (
              <button className="linkButton" type="button" onClick={clearCart}>
                Clear cart
              </button>
            ) : null}
          </div>

          {!lines.length ? (
            <div className="emptyState">
              <div className="emptyTitle">Your cart is empty</div>
              <div className="emptySubtitle">
                <Link to="/" className="link">
                  Browse products
                </Link>
              </div>
            </div>
          ) : (
            <div className="cartList">
              {lines.map((line) => (
                <article key={line.product.id} className="cartItem">
                  <Link to={`/product/${line.product.id}`} className="cartItemMedia">
                    <img
                      className="cartItemImage"
                      src={line.product.imageUrl}
                      alt={line.product.title}
                      loading="lazy"
                    />
                  </Link>
                  <div className="cartItemInfo">
                    <Link to={`/product/${line.product.id}`} className="cartItemTitle">
                      {line.product.title}
                    </Link>
                    <div className="cartItemMeta">
                      <QuantitySelect
                        value={line.quantity}
                        onChange={(qty) => setQuantity(line.product.id, qty)}
                        max={10}
                      />
                      <button
                        type="button"
                        className="linkButton danger"
                        onClick={() => removeFromCart(line.product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="cartItemPrice">
                    <div className="cartItemPriceEach">
                      ${line.product.price.toFixed(2)} <span className="muted">each</span>
                    </div>
                    <div className="cartItemPriceTotal">
                      ${(line.product.price * line.quantity).toFixed(2)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="cartSummary" aria-label="Order summary">
          <div className="summaryCard">
            <div className="summaryRow">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div className="summaryRow muted">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summaryDivider" />
            <button className="btn btnPrimary" type="button" disabled={!lines.length}>
              Proceed to Checkout
            </button>
            <Link className="btn btnGhost" to="/">
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}


