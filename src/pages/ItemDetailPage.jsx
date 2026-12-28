import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useItemDetail } from '../hooks/useItemDetail'
import { deleteItem } from '../lib/itemsApi'
import StateView from '../components/StateView'
import Card from '../components/Card'
import Button from '../components/Button'
import ErrorState from '../components/ErrorState'

export default function ItemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const notice = useLocation().state?.notice
  const { item, loading, error, reload } = useItemDetail(id)
  const [deleting, setDeleting] = useState(false)
  const [deleteFailed, setDeleteFailed] = useState(false)

  async function handleDelete() {
    if (!window.confirm('정말 삭제할까요?')) return
    setDeleting(true)
    setDeleteFailed(false)
    try {
      await deleteItem(id)
      navigate('/items', { state: { notice: '삭제했습니다.' } })
    } catch {
      setDeleteFailed(true)
      setDeleting(false)
    }
  }

  return (
    <StateView loading={loading} error={error} empty={!item} onRetry={reload}>
      {() => (
        <>
          {notice && <p className="notice">{notice}</p>}
          <Card title={item.title} subtitle={`${item.author} · ${'★'.repeat(item.rating)}`}>
            <p className="content">{item.content}</p>
          </Card>
          {deleteFailed && <ErrorState message="삭제에 실패했습니다. 다시 시도하세요." />}
          {user && (
            <>
              <Link to={`/items/${id}/edit`}>수정</Link>{' '}
              <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? '삭제 중...' : '삭제'}
              </Button>
            </>
          )}
        </>
      )}
    </StateView>
  )
}
