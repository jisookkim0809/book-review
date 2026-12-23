import Loading from './Loading'
import ErrorState from './ErrorState'
import EmptyState from './EmptyState'

// 모든 화면의 로딩 → 에러 → 빈 상태 → 정상 순서를 한곳에서 정한다.
export default function StateView({ loading, error, empty, onRetry, children }) {
  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={onRetry} />
  if (empty) return <EmptyState />
  return children()
}
