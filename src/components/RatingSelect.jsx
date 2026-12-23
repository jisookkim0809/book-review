export default function RatingSelect({ label, allLabel, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...props}>
        {allLabel && <option value="0">{allLabel}</option>}
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>{'★'.repeat(n)}</option>
        ))}
      </select>
    </label>
  )
}
