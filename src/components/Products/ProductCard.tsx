import { Link } from 'react-router-dom'
import type { Product } from '../../utils/products/types'
import RatingStars from './RatingStars'
import { useCart } from '../../utils/cart/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <article className="productCard">
      <Link to={`/product/${product.id}`} className="productImageWrap" aria-label={product.title}>
        <img className="productImage" src={product.imageUrl} alt={product.title} loading="lazy" />
      </Link>

      <div className="productBody">
        <Link to={`/product/${product.id}`} className="productTitle">
          {product.title}
        </Link>

        <div className="productMeta">
          <div className="productPrice">
            <span className="currency">$</span>
            {product.price.toFixed(2)}
          </div>
          <div className="productRating">
            <RatingStars value={product.rating} />
            <span className="productRatingCount">({product.ratingCount.toLocaleString()})</span>
          </div>
        </div>

        <button className="btn btnAccent" type="button" onClick={() => addToCart(product, 1)}>
          Add to Cart
        </button>
      </div>
    </article>
  )
}


