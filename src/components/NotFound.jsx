import { Link } from 'react-router-dom'

const NotFound = () => (
  <main className="product-not-found">
    <p className="eyebrow">404 · PAGE NOT FOUND</p>
    <h1>This page is out of stock.</h1>
    <p>The address may be incorrect, or the page may have moved.</p>
    <Link className="primary-button" to="/">Return to the store</Link>
  </main>
)

export default NotFound
