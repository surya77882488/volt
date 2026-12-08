import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice } from '../products'

const ProductCard = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist } = useContext(CartContext)
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)
  const isSaved = wishlist.includes(product.id)

  const handleAddToCart = () => {
    if (product.options) {
      navigate(`/product/${product.id}`)
      return
    }
    addToCart(product)
    setAdded(true)
  }

  return (
    <article className="product-card">
      <div className={`product-art ${product.tone}`}>
        <Link className="product-image-link" to={`/product/${product.id}`} aria-label={`View details for ${product.name}`}>
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
          <span className="view-product">View details <span aria-hidden="true">→</span></span>
        </Link>
        <button
          className={`wishlist${isSaved ? ' is-saved' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          aria-pressed={isSaved}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category} <span>·</span> {product.brand}</p>
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <div className="product-footer">
          <strong>{formatPrice(product.price)}</strong>
          <button
            onClick={handleAddToCart}
            aria-label={product.options ? `Choose options for ${product.name}` : `Add ${product.name} to cart`}
          >
            {added ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            )}
          </button>
        </div>
        <span className="card-stock"><span aria-hidden="true"></span> Sample listing</span>
      </div>
      <span className="sr-only" role="status">{added ? `${product.name} added to cart` : ''}</span>
    </article>
  )
}

export default ProductCard
