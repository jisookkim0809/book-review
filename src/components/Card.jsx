export default function Card({ title, subtitle, children }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">{subtitle}</p>
      {children}
    </article>
  )
}
