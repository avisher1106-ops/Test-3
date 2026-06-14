export const isFuture = (date: string) => new Date(date) > new Date()

export const formatDate = (date: string) =>
  new Date(date).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' })

export const formatDuration = (start: string, end: string): string => {
  const mins = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000)
  if (mins <= 0) return '—'
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return [h && `${h}ש׳`, m && `${m}ד׳`].filter(Boolean).join(' ')
}

export const toInputFormat = (dt: string) =>
  dt ? dt.replace(' ', 'T').slice(0, 16) : ''
