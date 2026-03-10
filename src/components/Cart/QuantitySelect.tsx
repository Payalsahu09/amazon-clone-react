export default function QuantitySelect({
  value,
  onChange,
  max = 10,
}: {
  value: number
  onChange: (qty: number) => void
  max?: number
}) {
  return (
    <select
      className="qtySelect"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label="Quantity"
    >
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <option key={n} value={n}>
          Qty: {n}
        </option>
      ))}
    </select>
  )
}


