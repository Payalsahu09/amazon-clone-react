import { useEffect, useMemo, useState } from 'react'
import { BANNERS } from '../../utils/banners'

export default function HeroCarousel() {
  const banners = useMemo(() => BANNERS, [])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % banners.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [banners.length])

  const active = banners[index]

  return (
    <section className="hero" aria-label="Promotions">
      <div className="heroSlide" style={{ backgroundImage: active.gradient }}>
        <div className="container heroInner">
          <div className="heroCopy">
            <div className="heroEyebrow">{active.eyebrow}</div>
            <h1 className="heroTitle">{active.title}</h1>
            <p className="heroSubtitle">{active.subtitle}</p>
            <button className="btn btnPrimary" type="button">
              {active.cta}
            </button>
          </div>

          <div className="heroControls" aria-label="Carousel controls">
            <button
              className="heroControl"
              type="button"
              onClick={() => setIndex((i) => (i - 1 + banners.length) % banners.length)}
              aria-label="Previous banner"
            >
              ‹
            </button>
            <div className="heroDots" aria-label="Carousel pagination">
              {banners.map((b, i) => (
                <button
                  key={b.id}
                  className={`heroDot ${i === index ? 'isActive' : ''}`}
                  onClick={() => setIndex(i)}
                  type="button"
                  aria-label={`Go to banner ${i + 1}`}
                />
              ))}
            </div>
            <button
              className="heroControl"
              type="button"
              onClick={() => setIndex((i) => (i + 1) % banners.length)}
              aria-label="Next banner"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}


