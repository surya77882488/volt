import { useContext, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
    const { cart, wishlist } = useContext(CartContext);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [menuOpen, setMenuOpen] = useState(false);
    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

    const handleSearch = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const search = String(formData.get("q") || "").trim();
        navigate(`/?q=${encodeURIComponent(search)}#collections`);
        setMenuOpen(false);
    };
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <nav className="nav-shell" aria-label="Main navigation">
                <Link className="brand" to="/" aria-label="Volt home">
                    <span className="brand-mark">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M13.2 2 5.8 13.1h5.3L10.8 22l7.4-12.1h-5.3L13.2 2Z" fill="currentColor" />
                        </svg>
                    </span>
                    <span>VOLT</span>
                </Link>

                <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
                    <NavLink to="/" end onClick={closeMenu}>Store</NavLink>
                    <a href="/#collections" onClick={closeMenu}>Collections</a>
                    <Link to="/help" onClick={closeMenu}>Support</Link>
                </div>

                <div className="nav-actions">
                    <form className="search-form" role="search" onSubmit={handleSearch}>
                        <input
                            key={searchParams.toString()}
                            type="search"
                            name="q"
                            defaultValue={searchParams.get("q") || ""}
                            placeholder="Search products"
                            aria-label="Search products"
                        />
                        <button className="search-submit" type="submit" aria-label="Submit product search">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="11" cy="11" r="6.5" />
                                <path d="m16 16 4 4" />
                            </svg>
                        </button>
                    </form>
                    <Link className="wishlist-nav" to="/wishlist" aria-label={`${wishlist.length} saved ${wishlist.length === 1 ? "item" : "items"}`} onClick={closeMenu}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>
                        <span className="wishlist-count">{wishlist.length}</span>
                    </Link>
                    <Link className="cart-button" to="/cart" aria-label={`Cart with ${cartCount} ${cartCount === 1 ? "item" : "items"}`} onClick={closeMenu}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" />
                            <circle cx="9" cy="19" r="1" />
                            <circle cx="17" cy="19" r="1" />
                        </svg>
                        <span className="cart-label">Cart</span>
                        <span className="cart-count">{cartCount}</span>
                    </Link>
                    <button
                        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;