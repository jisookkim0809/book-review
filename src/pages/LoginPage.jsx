import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'
import Loading from '../components/Loading'

export default function LoginPage() {
  const { user, loading, signIn } = useAuth()
  const from = useLocation().state?.from ?? '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [failed, setFailed] = useState(false)

  if (loading) return <Loading message="로그인 확인 중..." />
  // 로그인에 성공하면 user가 생기고, 원래 가려던 화면으로 이동한다
  if (user) return <Navigate to={from} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}
    if (!email.trim()) nextErrors.email = '이메일을 입력하세요.'
    if (!password) nextErrors.password = '비밀번호를 입력하세요.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFailed(false)
    try {
      await signIn(email.trim(), password)
    } catch {
      setFailed(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1>로그인</h1>
      {failed && <p className="error-text">로그인에 실패했습니다. 이메일과 비밀번호를 확인하세요.</p>}
      <form onSubmit={handleSubmit} noValidate>
        <Input label="이메일" type="email" autoComplete="username" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="비밀번호" type="password" autoComplete="current-password" value={password} error={errors.password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" disabled={submitting}>
          {submitting ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </>
  )
}
