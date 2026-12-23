export function validate(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = '책 제목을 입력하세요.'
  if (!values.author.trim()) errors.author = '저자를 입력하세요.'
  if (values.content.trim().length < 10) errors.content = '감상은 10자 이상 입력하세요.'
  return errors
}
