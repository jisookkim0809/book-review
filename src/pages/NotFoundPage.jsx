import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <h1>404 - 없는 주소입니다</h1>
      <Link to="/">홈으로</Link>
    </>
  )
}
