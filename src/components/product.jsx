import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard'
import { products } from '../products'

const Product = () => {
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const searchQuery = (searchParams.get('q') || '').trim()
  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase()
    const matches = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const searchable = [
        product.name,
        product.category,
        product.brand,
        product.sku,
        product.description,
        ...product.highlights,
        ...product.specifications.flat(),
        ...Object.entries(product.options ?? {}).flat()
      ].join(' ').toLowerCase()
      return matchesCategory && (!query || searchable.includes(query))
    })

    if (sortBy === 'price-low') return [...matches].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-high') return [...matches].sort((a, b) => b.price - a.price)
    return matches
  }, [category, searchQuery, sortBy])

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">NEW COLLECTION 2026</p>
          <h1>Everyday finds,<br />thoughtfully chosen.</h1>
          <p className="hero-description">Shop the things that keep you moving, comfortable, connected, and right at home.</p>
          <a className="primary-button" href="#collections">
            Shop collection
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5" /></svg>
          </a>
        </div>
        <div className="hero-visual" aria-label="HP Laptop">
          <div className="hero-glow"></div>
          <img src={products[0].image} alt="HP laptop with a silver finish" />
        </div>
      </section>

      <section className="collection" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED PICKS</p>
            <h2>Shop all departments</h2>
            <p className="section-description">Explore electronics, footwear, clothing, home essentials, and everyday personal care.</p>
          </div>
        </div>

        <div className="catalog-controls">
          <div className="category-filters" aria-label="Filter products by category">
            {categories.map((item) => (
              <button
                className={category === item ? 'category-filter active' : 'category-filter'}
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
                <span className="category-count">
                  {item === 'All' ? products.length : products.filter((product) => product.category === item).length}
                </span>
              </button>
            ))}
          </div>
          <label className="sort-control">
            <span>Sort by</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
        <div className="catalog-result-line" aria-live="polite">
          <span>{searchQuery ? `Results for “${searchQuery}”` : 'Shop our collection'}</span>
          <span>{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</span>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try a different search or clear the current filters.</p>
            <Link className="secondary-button" to="/">Clear search</Link>
          </div>
        )}
      </section>

      <section className="store-promises" aria-label="Store benefits">
        <article><span aria-hidden="true">↗</span><div><strong>Delivery info</strong><p>Example checkout details</p></div></article>
        <article><span aria-hidden="true">◇</span><div><strong>Everyday essentials</strong><p>Technology, style, home, and personal care</p></div></article>
        <article><span aria-hidden="true">↺</span><div><strong>Helpful answers</strong><p>Visit our demo help center</p></div></article>
      </section>
    </main>
  )
}

export default Product