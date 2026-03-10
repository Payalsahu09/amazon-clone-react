import { Link, useNavigate, useParams } from 'react-router-dom'
import RatingStars from '../../components/Products/RatingStars'
import { PRODUCTS } from '../../utils/products/products'
import { useCart } from '../../utils/cart/CartContext'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = PRODUCTS.find((p) => p.id === id)
  if (!product) {
    return (
      <div className="container section">
        <div className="emptyState">
          <div className="emptyTitle">Product not found</div>
          <div className="emptySubtitle">
            <Link to="/" className="link">
              Go back to home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container section">
      <div className="productDetails">
        <div className="productDetailsMedia">
          <img className="productDetailsImage" src={product.imageUrl} alt={product.title} />
        </div>

        <div className="productDetailsInfo">
          <div className="productDetailsCategory">{product.category}</div>
          <h1 className="productDetailsTitle">{product.title}</h1>

          <div className="productDetailsRating">
            <RatingStars value={product.rating} />
            <span className="productRatingCount">({product.ratingCount.toLocaleString()})</span>
          </div>

          <div className="productDetailsPrice">
            <span className="currency">$</span>
            {product.price.toFixed(2)}
          </div>

          <p className="productDetailsDesc">{product.description}</p>

          <div className="productDetailsActions">
            <button
              className="btn btnAccent"
              type="button"
              onClick={() => {
                addToCart(product, 1)
                navigate('/cart')
              }}
            >
              Add to Cart
            </button>
            <Link className="btn btnGhost" to="/">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


