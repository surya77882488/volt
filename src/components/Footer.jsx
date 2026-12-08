import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="site-footer" id="support">
    <div className="footer-main">
      <div className="footer-about">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark" aria-hidden="true">V</span>
          <span>VOLT</span>
        </Link>
        <p>Technology, style, and everyday essentials, brought together in one place.</p>
      </div>
      <div className="footer-links">
        <strong>Explore</strong>
        <Link to="/#collections">Shop all</Link>
        <Link to="/wishlist">Saved items</Link>
        <Link to="/cart">Shopping cart</Link>
      </div>
      <div className="footer-links">
        <strong>Customer care</strong>
        <Link to="/help">Help &amp; FAQs</Link>
        <Link to="/help#delivery">Delivery information</Link>
        <Link to="/help#returns">Returns information</Link>
      </div>
      <div className="footer-demo-note">
        <strong>Store preview</strong>
        <p>This is a demo storefront. Orders and checkout are simulated; no payments or shipments are processed.</p>
        <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Some product photos: Unsplash</a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© VOLT</span>
      <span>Made for exploring everyday finds.</span>
    </div>
  </footer>
)

export default Footer
