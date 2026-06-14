import { useEffect, useState } from 'react'
import {
  Box, Button, Card, CardActions, CardContent, Chip,
  CircularProgress, Container, FormControl, Grid,
  InputLabel, MenuItem, Select, Typography,
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import AddIcon from '@mui/icons-material/Add'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import EventBusyIcon from '@mui/icons-material/EventBusy'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { Link, useNavigate } from 'react-router-dom'
import { deleteMeeting, getGroups, getMeetingsByGroup } from '../api/api'
import ConfirmDialog from '../components/ConfirmDialog'
import Notification from '../components/Notification'
import { useNotification } from '../hooks/useNotification'
import type { Group, Meeting } from '../types'
import { formatDate, formatDuration, isFuture } from '../utils'

export default function Meetings() {
  const [groups, setGroups]       = useState<Group[]>([])
  const [meetings, setMeetings]   = useState<Meeting[]>([])
  const [groupId, setGroupId]     = useState<number | ''>('')
  const [loading, setLoading]     = useState(false)
  const [deleteId, setDeleteId]   = useState<number | null>(null)
  const { notif, show, hide }     = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    getGroups().then(r => setGroups(r.data)).catch(() => show('שגיאה בטעינת הקבוצות', 'error'))
  }, [])

  const handleGroupChange = async (id: number) => {
    setGroupId(id)
    setLoading(true)
    try {
      const r = await getMeetingsByGroup(id)
      setMeetings(r.data)
    } catch {
      show('שגיאה בטעינת הפגישות', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deleteId) return
    try {
      await deleteMeeting(deleteId)
      setMeetings(m => m.filter(x => x.id !== deleteId))
      show('הפגישה נמחקה בהצלחה', 'success')
    } catch {
      show('שגיאה במחיקת הפגישה', 'error')
    } finally {
      setDeleteId(null)
    }
  }

  const selectedGroup = groups.find(g => g.id === groupId)

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 }, px: { xs: 2, md: 3 } }}>
      <Notification {...notif} onClose={hide} />
      <ConfirmDialog
        open={!!deleteId}
        message="האם אתה בטוח שברצונך למחוק פגישה זו? לא ניתן לבטל פעולה זו."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />

      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" fontWeight={700} color="primary"
          sx={{ fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
          פגישות קבוצות פיתוח
        </Typography>
        <Button component={Link} to="/add" variant="contained" startIcon={<AddIcon />}>
          פגישה חדשה
        </Button>
      </Box>

      {/* Group selector */}
      <FormControl sx={{ mb: 4, width: { xs: '100%', sm: 320 } }}>
        <InputLabel>בחר קבוצת פיתוח</InputLabel>
        <Select value={groupId} label="בחר קבוצת פיתוח"
          onChange={e => handleGroupChange(e.target.value as number)}>
          {groups.map(g => <MenuItem key={g.id} value={g.id}>{g.name}</MenuItem>)}
        </Select>
      </FormControl>

      {/* States */}
      {!groupId && !loading && (
        <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
          <EventBusyIcon sx={{ fontSize: 64, mb: 2, opacity: 0.3 }} />
          <Typography variant="h6" color="text.secondary" fontWeight={400}>
            בחרו קבוצת פיתוח כדי לראות את הפגישות
          </Typography>
        </Box>
      )}

      {loading && <Box sx={{ textAlign: 'center', py: 6 }}><CircularProgress /></Box>}

      {!loading && groupId && meetings.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <EventBusyIcon sx={{ fontSize: 64, mb: 2, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary" fontWeight={400} gutterBottom>
            אין פגישות ל{selectedGroup?.name}
          </Typography>
          <Button component={Link} to="/add" variant="outlined" startIcon={<AddIcon />} sx={{ mt: 1 }}>
            הוסף פגישה ראשונה
          </Button>
        </Box>
      )}

      {/* Cards */}
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {meetings.map(m => {
          const future = isFuture(m.start_time)
          const accent = future ? '#E65100' : '#2E7D32'
          const bg     = future ? '#FFF8F5' : '#F5FBF5'

          return (
            <Grid item xs={12} sm={6} lg={4} key={m.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderTop: `4px solid ${accent}`, bgcolor: bg }}>
                <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                  {/* Title + badge */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5, gap: 1 }}>
                    <Typography variant="h6" fontWeight={600} sx={{ lineHeight: 1.3, fontSize: { xs: '1rem', md: '1.1rem' } }}>
                      {m.title}
                    </Typography>
                    <Chip label={future ? 'עתידית' : 'עברה'} size="small"
                      sx={{ bgcolor: accent, color: '#fff', fontWeight: 600, flexShrink: 0 }} />
                  </Box>

                  {/* Time */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5, color: 'text.secondary' }}>
                    <AccessTimeIcon sx={{ fontSize: 16 }} />
                    <Typography variant="body2">{formatDate(m.start_time)}</Typography>
                  </Box>

                  {/* Duration */}
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
                    ⏱ {formatDuration(m.start_time, m.end_time)}
                  </Typography>

                  {/* Location */}
                  {m.location && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', mb: 0.5 }}>
                      <LocationOnIcon sx={{ fontSize: 16 }} />
                      <Typography variant="body2">{m.location}</Typography>
                    </Box>
                  )}

                  {/* Notes */}
                  {m.notes && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, fontStyle: 'italic',
                      borderTop: '1px solid', borderColor: 'divider', pt: 1 }}>
                      {m.notes}
                    </Typography>
                  )}
                </CardContent>

                {/* Actions — clear hierarchy: edit is secondary, delete is danger */}
                <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                  <Button size="small" variant="outlined" startIcon={<EditOutlinedIcon />}
                    onClick={() => navigate(`/edit/${m.id}`)} sx={{ flex: 1 }}>
                    עדכן
                  </Button>
                  <Button size="small" variant="outlined" color="error" startIcon={<DeleteOutlineIcon />}
                    onClick={() => setDeleteId(m.id)} sx={{ flex: 1 }}>
                    מחק
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </Container>
  )
}
