import { useEffect, useState } from 'react'
import { getItems } from '../lib/itemsApi'

export function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let ignore = false // 화면을 벗어난 뒤 늦게 온 응답은 버린다
    setLoading(true)
    setError(null)

    getItems()
      .then((data) => !ignore && setItems(data))
      .catch((e) => !ignore && setError(e))
      .finally(() => !ignore && setLoading(false))

    return () => {
      ignore = true
    }
  }, [retry]) // 처음 1번 + '다시 시도'를 누를 때마다 실행

  return { items, loading, error, reload: () => setRetry((n) => n + 1) }
}
