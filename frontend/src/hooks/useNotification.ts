import { useState } from 'react'

export type Severity = 'success' | 'error' | 'info'

interface NotifState {
  open: boolean
  message: string
  severity: Severity
}

export function useNotification() {
  const [notif, setNotif] = useState<NotifState>({ open: false, message: '', severity: 'success' })

  const show = (message: string, severity: Severity = 'success') =>
    setNotif({ open: true, message, severity })

  const hide = () => setNotif(n => ({ ...n, open: false }))

  return { notif, show, hide }
}
