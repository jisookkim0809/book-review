import { NavLink, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'

export default function Layout() {
  const { pathname } = useLocation()
  const { user, signOut } = useAuth()

  return (
    <>
      <header className="header">
        <strong>📚 독서 리뷰</strong>
        <nav>
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/items" end>목록</NavLink>
          <NavLink to="/items/new">새 리뷰</NavLink>
          {user ? (
            <Button onClick={signOut}>로그아웃</Button>
          ) : (
            <NavLink to="/login">로그인</NavLink>
          )}
        </nav>
      </header>
      <main>
        {/* 주소가 바뀌면 key가 바뀌어 새로 그려지고, 애니메이션이 다시 실행된다 */}
        <div key={pathname} className="page">
          <Outlet />
        </div>
      </main>
    </>
  )
}
