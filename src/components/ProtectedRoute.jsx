import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Loading from './Loading'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()

  if (loading) return <Loading message="로그인 확인 중..." />
  // 로그인하지 않았으면 로그인 화면으로 보내고, 원래 가려던 주소를 기억한다
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
  return <Outlet />
}
