import { Alert, Slide, SlideProps, Snackbar, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import InfoIcon from '@mui/icons-material/Info'
import type { Severity } from '../hooks/useNotification'

interface Props {
  open: boolean
  message: string
  severity: Severity
  onClose: () => void
}

function SlideDown(props: SlideProps) {
  return <Slide {...props} direction="down" />
}

const icons: Record<Severity, React.ReactNode> = {
  success: <CheckCircleIcon sx={{ fontSize: 28 }} />,
  error:   <ErrorIcon sx={{ fontSize: 28 }} />,
  info:    <InfoIcon sx={{ fontSize: 28 }} />,
}

export default function Notification({ open, message, severity, onClose }: Props) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      TransitionComponent={SlideDown}
    >
      <Alert
        icon={icons[severity]}
        severity={severity}
        variant="filled"
        onClose={onClose}
        sx={{
          minWidth: 340,
          px: 3,
          py: 1.5,
          borderRadius: 3,
          fontSize: '1rem',
          fontWeight: 600,
          boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
          alignItems: 'center',
          '& .MuiAlert-message': { display: 'flex', alignItems: 'center' },
        }}
      >
        <Typography fontWeight={600} fontSize="1rem">{message}</Typography>
      </Alert>
    </Snackbar>
  )
}
