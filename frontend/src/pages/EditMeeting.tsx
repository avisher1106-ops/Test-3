import { useEffect, useState } from 'react'
import { Box, CircularProgress, Container, Paper, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { getMeeting, getGroups, updateMeeting } from '../api/api'
import MeetingForm from '../components/MeetingForm'
import Notification from '../components/Notification'
import { useNotification } from '../hooks/useNotification'
import type { Group, Meeting, MeetingFormData } from '../types'
import { toInputFormat } from '../utils'

export default function EditMeeting() {
  const { id } = useParams<{ id: string }>()
  const [groups, setGroups]   = useState<Group[]>([])
  const [initial, setInitial] = useState<MeetingFormData | null>(null)
  const { notif, show, hide } = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([getGroups(), getMeeting(Number(id))])
      .then(([gr, mr]) => {
        setGroups(gr.data)
        const m: Meeting = mr.data
        setInitial({
          group_id:   m.group_id,
          title:      m.title,
          start_time: toInputFormat(m.start_time),
          end_time:   toInputFormat(m.end_time),
          location:   m.location,
          notes:      m.notes,
        })
      })
      .catch(() => show('שגיאה בטעינת הפגישה', 'error'))
  }, [id])

  const handleSubmit = async (data: MeetingFormData) => {
    try {
      await updateMeeting(Number(id), data)
      show('הפגישה עודכנה בהצלחה!', 'success')
      setTimeout(() => navigate('/meetings'), 1500)
    } catch {
      show('שגיאה בעדכון הפגישה', 'error')
    }
  }

  if (!initial && !notif.open) return <Box sx={{ textAlign: 'center', mt: 8 }}><CircularProgress /></Box>

  return (
    <Container maxWidth="sm" sx={{ mt: { xs: 2, md: 4 }, px: { xs: 2, md: 3 } }}>
      <Notification {...notif} onClose={hide} />
      <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} color="primary" gutterBottom
          sx={{ fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
          עדכון פגישה
        </Typography>
        {initial && (
          <MeetingForm groups={groups} initial={initial} onSubmit={handleSubmit} submitLabel="עדכן פגישה" />
        )}
      </Paper>
    </Container>
  )
}
