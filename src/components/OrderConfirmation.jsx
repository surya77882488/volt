import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { formatPrice } from '../products'

const OrderConfirmation = () => {
  const { lastOrder } = useContext(CartContext)

  if (!lastOrder) {
    return (
      <main className="utility-page">
        <section className="utility-empty">
          <h1>No recent order</h1>
          <p>Your demo order summary is not available in this browser.</p>
          <Link className="primary-button" to="/">Return to the store</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="confirmation-page">
      <section className="confirmation-card">
        <div className="confirmation-check" aria-hidden="true">✓</div>
        <p className="eyebrow">DEMO ORDER CONFIRMED</p>
        <h1>{lastOrder.customer?.name ? `Thanks, ${lastOrder.customer.name}.` : 'Your sample order is recorded.'}</h1>
        <p className="confirmation-copy">Your sample order has been saved in this browser. No payment was collected and no items will be shipped.</p>
        <div className="order-reference"><span>Order reference</span><strong>{lastOrder.reference}</strong></div>
        <div className="confirmation-items">
          {lastOrder.items.map((item) => (
            <div className="confirmation-item" key={item.cartKey}>
              <span>
                {item.name}
                {Object.entries(item.options ?? {}).length > 0 && (
                  <small className="confirmation-options">{Object.entries(item.options).map(([name, value]) => `${name}: ${value}`).join(' · ')}</small>
                )}
                <span className="confirmation-quantity">× {item.quantity || 1}</span>
              </span>
              <strong>{formatPrice(item.price * (item.quantity || 1))}</strong>
            </div>
          ))}
          <div className="confirmation-total"><span>Total</span><strong>{formatPrice(lastOrder.subtotal)}</strong></div>
        </div>
        {lastOrder.customer?.address ? (
          <div className="delivery-address">
            <strong>Delivery address entered</strong>
            <span>{lastOrder.customer.address}, {lastOrder.customer.city}, {lastOrder.customer.region} {lastOrder.customer.postalCode}</span>
          </div>
        ) : (
          <p className="receipt-privacy-note">Delivery details are not saved in this demo.</p>
        )}
        <Link className="primary-button" to="/">Continue browsing</Link>
      </section>
    </main>
  )
}

export default OrderConfirmation
