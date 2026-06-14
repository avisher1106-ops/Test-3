import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import GroupsIcon from '@mui/icons-material/Groups'
import ScheduleIcon from '@mui/icons-material/Schedule'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import { Link } from 'react-router-dom'

const features = [
  { icon: <GroupsIcon sx={{ fontSize: 36, color: 'primary.main' }} />,   title: 'ניהול קבוצות', desc: 'עקבו אחרי כל קבוצות הפיתוח בחברה במקום אחד' },
  { icon: <CalendarMonthIcon sx={{ fontSize: 36, color: 'secondary.main' }} />, title: 'תזמון פגישות', desc: 'הוסיפו ועדכנו פגישות בצורה פשוטה ומהירה' },
  { icon: <ScheduleIcon sx={{ fontSize: 36, color: '#2E7D32' }} />,      title: 'מעקב זמנים', desc: 'ראו בצבע מי עתידית ומי כבר עברה' },
]

export default function Home() {
  return (
    <Box>
      {/* Hero */}
      <Box sx={{
        background: 'linear-gradient(135deg, #1565C0 0%, #003C8F 60%, #1A237E 100%)',
        color: 'white',
        py: { xs: 6, md: 10 },
        px: 2,
        textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <CalendarMonthIcon sx={{ fontSize: { xs: 60, md: 80 }, opacity: 0.9 }} />
          </Box>

          <Typography variant="h3" fontWeight={700} gutterBottom
            sx={{ fontSize: { xs: '1.9rem', sm: '2.5rem', md: '3rem' }, letterSpacing: '-0.02em' }}>
            מערכת ניהול פגישות
          </Typography>

          <Typography variant="h6" sx={{ opacity: 0.85, maxWidth: 520, mx: 'auto', mb: 4, lineHeight: 1.8,
            fontSize: { xs: '1rem', md: '1.2rem' } }}>
            פלטפורמה מרכזית לניהול פגישות קבוצות הפיתוח בחברה — פשוטה, מהירה וברורה.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link} to="/meetings"
              variant="contained" size="large"
              sx={{ bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: '#E3F2FD' }, fontWeight: 700 }}
            >
              צפה בפגישות
            </Button>
            <Button
              component={Link} to="/add"
              variant="outlined" size="large" startIcon={<AddCircleOutlineIcon />}
              sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.6)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
            >
              הוסף פגישה
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
        <Grid container spacing={3}>
          {features.map(({ icon, title, desc }) => (
            <Grid item xs={12} sm={4} key={title}>
              <Paper sx={{ p: 3, textAlign: 'center', height: '100%', border: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ mb: 1.5 }}>{icon}</Box>
                <Typography variant="h6" fontWeight={600} gutterBottom>{title}</Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
