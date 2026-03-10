export default function RatingStars({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100))
  return (
    <div className="stars" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      <div className="starsBase" aria-hidden="true">
        ★★★★★
      </div>
      <div className="starsFill" style={{ width: `${pct}%` }} aria-hidden="true">
        ★★★★★
      </div>
    </div>
  )
}


