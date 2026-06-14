import React, { useState } from 'react'
import {
  Box, Button, CircularProgress, Divider, FormControl,
  FormHelperText, InputLabel, MenuItem, Select, TextField, Typography,
} from '@mui/material'
import type { Group, MeetingFormData } from '../types'

interface Props {
  groups: Group[]
  initial: MeetingFormData
  onSubmit: (data: MeetingFormData) => Promise<void>
  requireFutureStart?: boolean
  submitLabel?: string
}

type Errors = Partial<Record<keyof MeetingFormData, string>>

export default function MeetingForm({ groups, initial, onSubmit, requireFutureStart, submitLabel = 'שמור' }: Props) {
  const [form, setForm]     = useState<MeetingFormData>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  const update = (field: keyof MeetingFormData) => (e: { target: { value: any } }) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = (): boolean => {
    const errs: Errors = {}
    if (!form.group_id)        errs.group_id  = 'שדה חובה'
    if (!form.title.trim())    errs.title     = 'שדה חובה'
    if (!form.location.trim()) errs.location  = 'שדה חובה'
    if (!form.notes.trim())    errs.notes     = 'שדה חובה'
    if (!form.start_time) {
      errs.start_time = 'שדה חובה'
    } else if (requireFutureStart && new Date(form.start_time) <= new Date()) {
      errs.start_time = 'זמן ההתחלה חייב להיות בעתיד'
    }
    if (!form.end_time) {
      errs.end_time = 'שדה חובה'
    } else if (form.start_time && new Date(form.end_time) <= new Date(form.start_time)) {
      errs.end_time = 'זמן הסיום חייב להיות לאחר זמן ההתחלה'
    }
    setErrors(errs)
    return !Object.values(errs).some(Boolean)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try { await onSubmit(form) } finally { setLoading(false) }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
        * כל השדות הם שדות חובה
      </Typography>

      {/* Group + Title */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <FormControl required error={!!errors.group_id}>
          <InputLabel>קבוצת פיתוח *</InputLabel>
          <Select value={form.group_id} label="קבוצת פיתוח *" onChange={update('group_id')}
            displayEmpty renderValue={v => v ? groups.find(g => g.id === v)?.name : ''}>
            {groups.map(g => <MenuItem key={g.id} value={g.id}>{g.name}</MenuItem>)}
          </Select>
          {errors.group_id && <FormHelperText>{errors.group_id}</FormHelperText>}
        </FormControl>

        <TextField label="כותרת הפגישה *" value={form.title}
          onChange={update('title')} error={!!errors.title} helperText={errors.title} />

        <Divider><Typography variant="caption" color="text.secondary">זמני הפגישה</Typography></Divider>

        {/* Time fields side by side */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <TextField label="זמן התחלה *" type="datetime-local" InputLabelProps={{ shrink: true }}
            value={form.start_time} onChange={update('start_time')}
            error={!!errors.start_time} helperText={errors.start_time || (requireFutureStart ? 'חייב להיות בעתיד' : ' ')} />
          <TextField label="זמן סיום *" type="datetime-local" InputLabelProps={{ shrink: true }}
            value={form.end_time} onChange={update('end_time')}
            error={!!errors.end_time} helperText={errors.end_time || 'חייב להיות לאחר ההתחלה'} />
        </Box>

        <Divider><Typography variant="caption" color="text.secondary">פרטים נוספים</Typography></Divider>

        <TextField label="חדר / מיקום *" value={form.location}
          onChange={update('location')} error={!!errors.location} helperText={errors.location}
          placeholder='לדוגמה: "Blue Room", "New York Room"' />

        <TextField label="תיאור הפגישה *" multiline rows={3} value={form.notes}
          onChange={update('notes')} error={!!errors.notes} helperText={errors.notes} />

        <Button type="submit" variant="contained" size="large" disabled={loading}
          sx={{ mt: 1, py: 1.5 }}>
          {loading ? <CircularProgress size={22} color="inherit" /> : submitLabel}
        </Button>
      </Box>
    </Box>
  )
}
