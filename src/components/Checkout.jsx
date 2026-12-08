import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice } from '../products'

const Checkout = () => {
  const { cart, placeOrder } = useContext(CartContext)
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const subtotal = cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0)

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const customer = Object.fromEntries(formData.entries())
    const order = placeOrder(customer)

    if (!order) {
      setError('Your cart is empty. Add an item before checking out.')
      return
    }

    navigate('/order-confirmation')
  }

  if (cart.length === 0) {
    return (
      <main className="utility-page">
        <section className="utility-empty">
          <h1>Your cart is empty</h1>
          <p>Add a product before continuing to checkout.</p>
          <Link className="primary-button" to="/#collections">Browse products</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      <div className="checkout-title">
        <Link className="back-to-products" to="/cart"><span aria-hidden="true">←</span> Back to cart</Link>
        <p className="eyebrow">SECURE CHECKOUT</p>
        <h1>Delivery details</h1>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="form-section">
            <h2>Contact information</h2>
            <div className="form-grid">
              <label className="form-field full">
                <span>Full name</span>
                <input name="name" autoComplete="name" required maxLength="100" />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className="form-field">
                <span>Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" inputMode="numeric" required pattern="[0-9]{8,15}" title="Enter 8 to 15 digits, without spaces or symbols" />
              </label>
            </div>
          </section>

          <section className="form-section">
            <h2>Delivery address</h2>
            <div className="form-grid">
              <label className="form-field full">
                <span>Address</span>
                <input name="address" autoComplete="street-address" required maxLength="160" />
              </label>
              <label className="form-field">
                <span>City</span>
                <input name="city" autoComplete="address-level2" required maxLength="80" />
              </label>
              <label className="form-field">
                <span>State / region</span>
                <input name="region" autoComplete="address-level1" required maxLength="80" />
              </label>
              <label className="form-field">
                <span>PIN code</span>
                <input name="postalCode" autoComplete="postal-code" inputMode="numeric" required pattern="[0-9]{6}" title="Enter a 6-digit PIN code" />
              </label>
            </div>
          </section>

          <section className="form-section payment-section">
            <h2>Payment</h2>
            <label className="payment-option">
              <input type="radio" name="payment" value="Pay on delivery (demo)" defaultChecked />
              <span><strong>Pay on delivery</strong><small>Demo checkout only — no payment is collected.</small></span>
            </label>
          </section>

          <p className="checkout-disclaimer">This is a demo store. Submitting creates a sample order in this browser only; no payment is processed and no shipment is created.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="place-order-button" type="submit">Place demo order · {formatPrice(subtotal)}</button>
        </form>

        <aside className="checkout-summary">
          <h2>Order summary <span>{cart.length} {cart.length === 1 ? 'item' : 'items'}</span></h2>
          <div className="checkout-items">
            {cart.map((item) => (
              <div className="checkout-item" key={item.cartKey}>
                <div className={`checkout-item-image ${item.tone}`}>
                  <img src={item.image} alt="" />
                  <span>{item.quantity || 1}</span>
                </div>
                <div>
                  <strong>{item.name}</strong>
                  {Object.entries(item.options ?? {}).length > 0 && (
                    <small>{Object.entries(item.options).map(([name, value]) => `${name}: ${value}`).join(' · ')}</small>
                  )}
                  <small>{formatPrice(item.price)} each</small>
                </div>
                <strong>{formatPrice(item.price * (item.quantity || 1))}</strong>
              </div>
            ))}
          </div>
          <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="summary-row"><span>Delivery</span><strong className="free-delivery">Free</strong></div>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
          <p className="tax-note">Prices include applicable taxes.</p>
        </aside>
      </div>
    </main>
  )
}

export default Checkout
