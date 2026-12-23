import { useNavigate } from 'react-router'
import ItemForm from '../components/ItemForm'
import { createItem } from '../lib/itemsApi'

export default function ItemNewPage() {
  const navigate = useNavigate()

  async function handleCreate(values) {
    const created = await createItem(values)
    navigate(`/items/${created.id}`, { state: { notice: '등록했습니다.' } })
  }

  return (
    <>
      <h1>새 리뷰</h1>
      <ItemForm submitLabel="등록" onSubmit={handleCreate} />
    </>
  )
}
