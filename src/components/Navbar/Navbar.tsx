import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../../utils/cart/CartContext'

function useQueryValue(key: string) {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search).get(key) ?? '', [search, key])
}

export default function Navbar() {
  const navigate = useNavigate()
  const qFromUrl = useQueryValue('q')
  const catFromUrl = useQueryValue('cat')
  const [query, setQuery] = useState(qFromUrl)
  const { count } = useCart()

  // keep input in sync when user uses category links / back-forward
  useEffect(() => {
    setQuery(qFromUrl)
  }, [qFromUrl])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (catFromUrl) params.set('cat', catFromUrl)
    const suffix = params.toString() ? `?${params.toString()}` : ''
    navigate(`/${suffix}`)
  }

  return (
    <div className="navbar">
      <div className="container navbarInner">
        <Link to="/" className="navLogo" aria-label="Amazon clone home">
          <span className="navLogoMark">a</span>
          <span className="navLogoText">mazon</span>
        </Link>

        <button className="navLocation" type="button" aria-label="Select delivery location">
          <span className="navLocationTop">Deliver to</span>
          <span className="navLocationBottom">Your location</span>
        </button>

        <form className="navSearch" onSubmit={onSubmit} role="search">
          <span className="navSearchTag" aria-hidden="true">
            All
          </span>
          <input
            className="navSearchInput"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Amazon clone"
            aria-label="Search products"
          />
          <button className="navSearchBtn" type="submit" aria-label="Search">
            Search
          </button>
        </form>

        <nav className="navLinks" aria-label="Account and orders">
          <button className="navLink" type="button">
            <span className="navLinkTop">Hello, sign in</span>
            <span className="navLinkBottom">Account &amp; Lists</span>
          </button>
          <button className="navLink" type="button">
            <span className="navLinkTop">Returns</span>
            <span className="navLinkBottom">&amp; Orders</span>
          </button>
          <Link to="/cart" className="navCart" aria-label={`Cart, ${count} items`}>
            <span className="navCartCount">{count}</span>
            <svg
              className="navCartIcon"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.5 6H21l-1.7 7.2a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.6L5.4 3.6A1.5 1.5 0 0 0 4 2.5H2.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.2 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4ZM17.2 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z"
                fill="currentColor"
              />
            </svg>
            <span className="navCartText">Cart</span>
          </Link>
        </nav>
      </div>
    </div>
  )
}


