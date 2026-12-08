import { useContext, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice, products } from '../products'
import ProductCard from './ProductCard'

const ProductDetails = () => {
  const { productId } = useParams()
  const { addToCart, wishlist, toggleWishlist } = useContext(CartContext)
  const product = products.find((item) => item.id === Number(productId))
  const [optionSelection, setOptionSelection] = useState(null)
  const [addedProductId, setAddedProductId] = useState(null)
  const defaultOptions = Object.fromEntries(
    Object.entries(product?.options ?? {}).map(([name, choices]) => [name, choices[0]])
  )
  const selectedOptions = optionSelection?.productId === product?.id
    ? optionSelection.values
    : defaultOptions
  const added = addedProductId === product?.id

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>We couldn't find that product</h1>
        <p>It may have moved or is no longer available.</p>
        <Link className="primary-button" to="/">Back to the store</Link>
      </main>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, selectedOptions)
    setAddedProductId(product.id)
  }
  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3)
  const isSaved = wishlist.includes(product.id)

  return (
    <main className="details-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Store</Link>
        <span aria-hidden="true">/</span>
        <Link to="/#collections">Shop all departments</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="details-layout">
        <div className={`details-image ${product.tone}`}>
          <img src={product.image} alt={product.name} />
          <span className="image-zoom-hint">Product image</span>
        </div>

        <div className="details-copy">
          <p className="eyebrow">{product.brand.toUpperCase()} · {product.category.toUpperCase()}</p>
          <h1>{product.name}</h1>
          <p className="product-sku">SKU: {product.sku}</p>
          <p className="details-description">{product.description}</p>

          <div className="product-assurance">
            <span aria-hidden="true">✓</span> Sample catalog · photos are illustrative
          </div>

          <div className="details-highlights">
            <h2>Product highlights</h2>
            <ul>
              {product.highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <button
            className={`details-save-button${isSaved ? ' is-saved' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={isSaved}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            {isSaved ? 'Saved to your wishlist' : 'Save for later'}
          </button>
        </div>

        <aside className="purchase-card">
          <p className="purchase-label">Price</p>
          <p className="purchase-price">{formatPrice(product.price)}</p>
          <p className="tax-note">Inclusive of all taxes</p>
          {Object.entries(product.options ?? {}).length > 0 && (
            <div className="product-options" aria-label="Choose product options">
              {Object.entries(product.options).map(([name, choices]) => (
                <label className="product-option" key={name}>
                  <span>{name}</span>
                  <select
                    value={selectedOptions[name] ?? choices[0]}
                    onChange={(event) => setOptionSelection({
                      productId: product.id,
                      values: { ...selectedOptions, [name]: event.target.value }
                    })}
                  >
                    {choices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
                  </select>
                </label>
              ))}
            </div>
          )}
          <div className="delivery-note">
            <span className="delivery-check" aria-hidden="true">✓</span>
            <span><strong>Delivery estimate</strong><br />Shipping is not enabled in this demo.</span>
          </div>
          <button className="details-add-button" onClick={handleAddToCart}>
            {added ? 'Add another to cart' : 'Add to cart'}
          </button>
          {added && (
            <p className="added-message" role="status">
              Added to your cart. <Link to="/cart">View cart</Link>
            </p>
          )}
          <p className="secure-note">Demo checkout · No payment collected</p>
          <p className="sku-note">Product code: {product.sku}</p>
        </aside>
      </section>

      <section className="specifications-section">
        <div className="specifications-heading">
          <p className="eyebrow">THE DETAILS</p>
          <h2>Specifications</h2>
        </div>
        <dl className="specifications-list">
          {product.specifications.map(([label, value]) => (
            <div className="specification-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="catalog-note">Product information is provided for this demo storefront. Please confirm exact configuration and included accessories with the seller before purchase.</p>
      </section>

      <section className="related-products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MORE TO EXPLORE</p>
            <h2>You may also like</h2>
          </div>
          <Link to="/#collections">Browse collection <span aria-hidden="true">→</span></Link>
        </div>
        <div className="product-grid">
          {relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </main>
  )
}

export default ProductDetails
