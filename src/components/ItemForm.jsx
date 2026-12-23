import { useState } from 'react'
import Input from './Input'
import TextArea from './TextArea'
import RatingSelect from './RatingSelect'
import Button from './Button'
import ErrorState from './ErrorState'
import { validate } from '../lib/validate'

const EMPTY = { title: '', author: '', rating: 5, content: '' }

export default function ItemForm({ initialValues = EMPTY, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [failed, setFailed] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault() // 새로고침 막기
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFailed(false)
    try {
      await onSubmit({
        title: values.title.trim(),
        author: values.author.trim(),
        rating: Number(values.rating),
        content: values.content.trim(),
      })
    } catch {
      setFailed(true)
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {failed && <ErrorState message="저장에 실패했습니다. 다시 시도하세요." />}
      <Input label="책 제목" name="title" value={values.title} onChange={handleChange} error={errors.title} />
      <Input label="저자" name="author" value={values.author} onChange={handleChange} error={errors.author} />
      <RatingSelect label="별점" name="rating" value={values.rating} onChange={handleChange} />
      <TextArea label="감상" name="content" value={values.content} onChange={handleChange} error={errors.content} />
      <p className="muted">{values.content.length}자</p>
      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitLabel}
      </Button>
    </form>
  )
}
