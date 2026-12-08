import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice } from '../products'

const Cart = () => {
  const {cart, removeFromCart, updateQuantity}=useContext(CartContext)
  const subtotal = cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0)
  const itemCount = cart.reduce((total, item) => total + (item.quantity || 1), 0)

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>Shopping cart</h1>
        {cart.length > 0 && <p className="cart-item-count">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>}
      </div>

      {cart.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" />
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Explore the collection and find something exceptional.</p>
          <Link className="primary-button" to="/">Continue shopping</Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.cartKey}>
                <div className={`cart-item-art ${item.tone || 'violet'}`}>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <p>{item.category}</p>
                  <h2><Link to={`/product/${item.id}`}>{item.name}</Link></h2>
                  {Object.entries(item.options ?? {}).length > 0 && (
                    <p className="cart-item-options">{Object.entries(item.options).map(([name, value]) => `${name}: ${value}`).join(' · ')}</p>
                  )}
                  <strong>{formatPrice(item.price)}</strong>
                  <span className="line-total">{formatPrice(item.price * (item.quantity || 1))} total</span>
                </div>
                <div className="quantity">
                  <button disabled={(item.quantity || 1) <= 1} onClick={() => updateQuantity(item.cartKey, (item.quantity || 1) - 1)} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity || 1}</span>
                  <button onClick={() => updateQuantity(item.cartKey, (item.quantity || 1) + 1)} aria-label="Increase quantity">+</button>
                </div>
                <button className="remove-button" onClick={() => removeFromCart(item.cartKey)} aria-label={`Remove ${item.name}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M8 7l1 13h6l1-13" /></svg>
                </button>
              </article>
            ))}
          </section>

          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="summary-row"><span>Shipping</span><strong>Free</strong></div>
            <p className="tax-note">Prices include applicable taxes.</p>
            <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
            <Link className="checkout-button" to="/checkout">Proceed to checkout</Link>
            <p className="secure-note">Demo checkout · No payment processed</p>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart