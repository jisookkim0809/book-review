import { useEffect, useState } from 'react'
import { getItem } from '../lib/itemsApi'

export function useItemDetail(id) {
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    getItem(id)
      .then((data) => !ignore && setItem(data))
      .catch((e) => !ignore && setError(e))
      .finally(() => !ignore && setLoading(false))

    return () => {
      ignore = true
    }
  }, [id, retry]) // 주소의 id가 바뀌면 다시 조회

  return { item, loading, error, reload: () => setRetry((n) => n + 1) }
}
