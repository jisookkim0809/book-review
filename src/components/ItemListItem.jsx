import { memo } from 'react'
import { Link } from 'react-router'
import Card from './Card'

// memo: item이 그대로면 다시 그리지 않는다 (검색어를 입력할 때 유용)
function ItemListItem({ item }) {
  return (
    <li>
      <Link to={`/items/${item.id}`}>
        <Card title={item.title} subtitle={`${item.author} · ${'★'.repeat(item.rating)}`} />
      </Link>
    </li>
  )
}

export default memo(ItemListItem)
