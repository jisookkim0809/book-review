import ItemListItem from './ItemListItem'

export default function ItemList({ items }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <ItemListItem key={item.id} item={item} />
      ))}
    </ul>
  )
}
