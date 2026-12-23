import { Link } from 'react-router'
import Card from './Card'

export default function ItemList({ items }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={`/items/${item.id}`}>
            <Card title={item.title} subtitle={`${item.author} · ${'★'.repeat(item.rating)}`} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
