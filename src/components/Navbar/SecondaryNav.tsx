import { NavLink, useLocation } from 'react-router-dom'

const CATEGORIES = ['All', "Today\'s Deals", 'Electronics', 'Fashion', 'Books', 'Home', 'Beauty'] as const

function buildCategoryLink(category: string, search: string) {
  const params = new URLSearchParams(search)
  if (category === 'All') params.delete('cat')
  else params.set('cat', category)
  const qs = params.toString()
  return `/${qs ? `?${qs}` : ''}`
}

export default function SecondaryNav() {
  const { search } = useLocation()

  return (
    <div className="subnav">
      <div className="container subnavInner">
        {CATEGORIES.map((c) => (
          <NavLink
            key={c}
            to={buildCategoryLink(c, search)}
            className={({ isActive }) => `subnavLink ${isActive ? 'isActive' : ''}`}
            end={c === 'All'}
          >
            {c}
          </NavLink>
        ))}
      </div>
    </div>
  )
}


