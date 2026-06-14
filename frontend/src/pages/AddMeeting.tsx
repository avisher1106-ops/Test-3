import { useEffect, useState } from 'react'
import { Container, Paper, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { addMeeting, getGroups } from '../api/api'
import MeetingForm from '../components/MeetingForm'
import Notification from '../components/Notification'
import { useNotification } from '../hooks/useNotification'
import type { Group, MeetingFormData } from '../types'

const EMPTY: MeetingFormData = { group_id: '', title: '', start_time: '', end_time: '', location: '', notes: '' }

export default function AddMeeting() {
  const [groups, setGroups]   = useState<Group[]>([])
  const { notif, show, hide } = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    getGroups().then(r => setGroups(r.data)).catch(() => show('שגיאה בטעינת הקבוצות', 'error'))
  }, [])

  const handleSubmit = async (data: MeetingFormData) => {
    try {
      await addMeeting(data)
      show('הפגישה נוספה בהצלחה!', 'success')
      setTimeout(() => navigate('/meetings'), 1500)
    } catch {
      show('שגיאה בהוספת הפגישה', 'error')
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: { xs: 2, md: 4 }, px: { xs: 2, md: 3 } }}>
      <Notification {...notif} onClose={hide} />
      <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} color="primary" gutterBottom
          sx={{ fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
          הוספת פגישה חדשה
        </Typography>
        <MeetingForm groups={groups} initial={EMPTY} onSubmit={handleSubmit} requireFutureStart submitLabel="הוסף פגישה" />
      </Paper>
    </Container>
  )
}
