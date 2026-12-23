import { supabase } from './supabase'

const table = () => supabase.from('reviews')

// Supabase는 실패해도 예외를 던지지 않고 error에 담아 주므로, 여기서 던져 준다.
function unwrap({ data, error }) {
  if (error) throw error
  return data
}

export const getItems = async () =>
  unwrap(await table().select('*').order('created_at', { ascending: false }))

export const getItem = async (id) =>
  unwrap(await table().select('*').eq('id', id).maybeSingle())

export const createItem = async (values) =>
  unwrap(await table().insert(values).select().single())

export const updateItem = async (id, values) =>
  unwrap(await table().update(values).eq('id', id).select().single())

export const deleteItem = async (id) => {
  const rows = unwrap(await table().delete().eq('id', id).select())
  if (rows.length === 0) throw new Error('삭제된 데이터가 없습니다.')
}
