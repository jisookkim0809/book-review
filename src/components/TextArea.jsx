export default function TextArea({ label, error, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea rows="6" {...props} />
      {error && <small className="error-text">{error}</small>}
    </label>
  )
}
