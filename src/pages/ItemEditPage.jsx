import { useNavigate, useParams } from 'react-router'
import { useItemDetail } from '../hooks/useItemDetail'
import { updateItem } from '../lib/itemsApi'
import StateView from '../components/StateView'
import ItemForm from '../components/ItemForm'

export default function ItemEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { item, loading, error, reload } = useItemDetail(id)

  async function handleUpdate(values) {
    await updateItem(id, values)
    navigate(`/items/${id}`, { state: { notice: '수정했습니다.' } })
  }

  return (
    <>
      <h1>리뷰 수정</h1>
      <StateView loading={loading} error={error} empty={!item} onRetry={reload}>
        {() => <ItemForm key={item.id} initialValues={item} submitLabel="수정" onSubmit={handleUpdate} />}
      </StateView>
    </>
  )
}
