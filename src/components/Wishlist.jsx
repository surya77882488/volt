import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { products } from '../products'
import ProductCard from './ProductCard'

const Wishlist = () => {
  const { wishlist } = useContext(CartContext)
  const savedProducts = products.filter((product) => wishlist.includes(product.id))

  return (
    <main className="utility-page">
      <header className="utility-heading">
        <p className="eyebrow">YOUR SHORTLIST</p>
        <h1>Saved items</h1>
        <p>Keep the products you love close by.</p>
      </header>
      {savedProducts.length ? (
        <div className="product-grid">
          {savedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <section className="utility-empty">
          <div className="empty-icon" aria-hidden="true">♡</div>
          <h2>Nothing saved just yet</h2>
          <p>Tap the heart on any product to keep it here.</p>
          <Link className="primary-button" to="/#collections">Explore the collection</Link>
        </section>
      )}
    </main>
  )
}

export default Wishlist
