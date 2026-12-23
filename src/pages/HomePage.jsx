import { useItems } from '../hooks/useItems'
import StateView from '../components/StateView'
import ItemList from '../components/ItemList'

export default function HomePage() {
  const { items, loading, error, reload } = useItems()

  return (
    <>
      <h1>최근 리뷰</h1>
      <StateView loading={loading} error={error} empty={items.length === 0} onRetry={reload}>
        {() => (
          <>
            <p>지금까지 {items.length}권을 기록했습니다.</p>
            <ItemList items={items.slice(0, 3)} />
          </>
        )}
      </StateView>
    </>
  )
}
