import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import HeroCarousel from '../../components/Hero/HeroCarousel'
import ProductGrid from '../../components/Products/ProductGrid'
import { PRODUCTS } from '../../utils/products/products'
import type { Product } from '../../utils/products/types'

function normalize(s: string) {
  return s.trim().toLowerCase()
}

function filterProducts(products: Product[], q: string, cat: string) {
  const query = normalize(q)
  const category = cat.trim()

  return products.filter((p) => {
    const matchesCategory = !category || p.category === category
    if (!matchesCategory) return false
    if (!query) return true
    const hay = normalize(`${p.title} ${p.description} ${p.category}`)
    return hay.includes(query)
  })
}

export default function HomePage() {
  const { search } = useLocation()
  const params = useMemo(() => new URLSearchParams(search), [search])
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''

  const products = useMemo(() => filterProducts(PRODUCTS, q, cat), [q, cat])

  return (
    <div className="page">
      <HeroCarousel />

      <section className="container section">
        <div className="sectionHeader">
          <h2 className="sectionTitle">
            {cat ? cat : 'Featured'}{' '}
            {q ? <span className="sectionMuted">• results for “{q}”</span> : null}
          </h2>
          <div className="sectionMeta">{products.length} items</div>
        </div>

        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <div className="emptyState">
            <div className="emptyTitle">No products found</div>
            <div className="emptySubtitle">Try a different search or category.</div>
          </div>
        )}
      </section>
    </div>
  )
}


