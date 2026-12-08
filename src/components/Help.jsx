import { Link } from 'react-router-dom'

const Help = () => (
  <main className="help-page">
    <header className="utility-heading">
      <p className="eyebrow">HERE TO HELP</p>
      <h1>Help &amp; FAQs</h1>
      <p>Quick answers about browsing, demo orders, delivery, and returns.</p>
    </header>

    <section className="help-section" aria-labelledby="orders-title">
      <h2 id="orders-title">Orders &amp; checkout</h2>
      <details>
        <summary>Can I place a real order here?</summary>
        <p>No. VOLT is a demo storefront. Checkout creates a sample order in this browser only; it does not collect payment or arrange delivery.</p>
      </details>
      <details>
        <summary>Why does checkout ask for my address?</summary>
        <p>The address fields demonstrate a typical checkout flow. The information stays in this browser and is not sent to a server.</p>
      </details>
      <details>
        <summary>Will my cart still be here later?</summary>
        <p>Your cart and saved items are stored locally in this browser. Clearing browser storage removes them.</p>
      </details>
    </section>

    <section className="help-section" id="delivery" aria-labelledby="delivery-title">
      <h2 id="delivery-title">Delivery information</h2>
      <p>This demo displays free delivery as an example. No items are stocked, dispatched, or shipped.</p>
    </section>

    <section className="help-section" id="returns" aria-labelledby="returns-title">
      <h2 id="returns-title">Returns &amp; product information</h2>
      <p>Product prices, descriptions, and specifications are sample catalog content. Check directly with the manufacturer or a retailer for current product details before making a real purchase.</p>
    </section>

    <div className="help-actions">
      <Link className="primary-button" to="/#collections">Browse products</Link>
      <Link className="secondary-button" to="/cart">View your cart</Link>
    </div>
  </main>
)

export default Help
