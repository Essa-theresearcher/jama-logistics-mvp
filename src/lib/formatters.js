import { format } from 'date-fns'

export const formatZmw = (value = 0) => `K ${Number(value || 0).toLocaleString()}`

export const formatDate = (dateValue) => {
  if (!dateValue) return '-'
  return format(new Date(dateValue), 'dd MMM yyyy')
}
