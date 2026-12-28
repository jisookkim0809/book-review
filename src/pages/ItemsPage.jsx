import { useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { useItems } from '../hooks/useItems'
import StateView from '../components/StateView'
import ItemList from '../components/ItemList'
import Input from '../components/Input'
import RatingSelect from '../components/RatingSelect'
import EmptyState from '../components/EmptyState'

export default function ItemsPage() {
  const { items, loading, error, reload } = useItems()
  const [keyword, setKeyword] = useState('')
  const [rating, setRating] = useState(0)
  const notice = useLocation().state?.notice

  // 계산으로 얻을 수 있는 값은 state로 만들지 않는다.
  // useMemo: 목록, 검색어, 별점이 바뀔 때만 다시 거른다.
  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          item.title.toLowerCase().includes(keyword.toLowerCase()) &&
          (rating === 0 || item.rating === rating),
      ),
    [items, keyword, rating],
  )

  return (
    <>
      <h1>리뷰 목록</h1>
      {notice && <p className="notice">{notice}</p>}
      <Input label="제목 검색" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <RatingSelect label="별점" allLabel="전체" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
      <StateView loading={loading} error={error} empty={items.length === 0} onRetry={reload}>
        {() =>
          filtered.length === 0 ? (
            <EmptyState message="조건에 맞는 리뷰가 없습니다." />
          ) : (
            <ItemList items={filtered} />
          )
        }
      </StateView>
    </>
  )
}
