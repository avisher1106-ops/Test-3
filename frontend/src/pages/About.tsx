import { Avatar, Box, Chip, Container, Divider, Paper, Typography } from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import StorageIcon from '@mui/icons-material/Storage'
import WebIcon from '@mui/icons-material/Web'

const stack = [
  { icon: <WebIcon />,     label: 'React + TypeScript' },
  { icon: <CodeIcon />,    label: 'Node.js + Express' },
  { icon: <StorageIcon />, label: 'MySQL' },
]

export default function About() {
  return (
    <Container maxWidth="sm" sx={{ mt: { xs: 3, md: 6 }, px: { xs: 2, md: 3 } }}>
      <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h4" fontWeight={700} color="primary" textAlign="center" gutterBottom
          sx={{ fontSize: { xs: '1.6rem', md: '2.125rem' } }}>
          אודות המערכת
        </Typography>

        <Typography color="text.secondary" lineHeight={1.9} paragraph>
          מערכת לניהול פגישות קבוצות פיתוח – אפליקציית Full Stack המאפשרת צפייה,
          הוספה, עדכון ומחיקה של פגישות בצורה נוחה ואינטואיטיבית.
          המערכת בנויה על ארכיטקטורת REST עם תמיכה מלאה ב-CRUD.
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', my: 2 }}>
          {stack.map(({ icon, label }) => (
            <Chip key={label} icon={icon} label={label} variant="outlined" color="primary" size="small" />
          ))}
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: { xs: 48, md: 56 }, height: { xs: 48, md: 56 } }}>
            <CodeIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={600}>avigail shermaister</Typography>
            <Typography variant="body2" color="text.secondary">Full Stack Developer</Typography>
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}
