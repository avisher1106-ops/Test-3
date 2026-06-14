import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary:    { main: '#1565C0', light: '#5E92F3', dark: '#003C8F' },
    secondary:  { main: '#E65100', light: '#FF833A', dark: '#AC1900' },
    error:      { main: '#D32F2F' },
    success:    { main: '#2E7D32' },
    background: { default: '#F0F4F8', paper: '#FFFFFF' },
    text:       { primary: '#1A202C', secondary: '#64748B' },
    divider:    '#E2E8F0',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", Arial, sans-serif',
    h3: { fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, letterSpacing: '0.02em' },
    body2: { lineHeight: 1.6 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '8px 20px',
          transition: 'all 0.2s ease',
        },
        sizeLarge: { padding: '12px 28px', fontSize: '1rem' },
        containedPrimary: {
          boxShadow: '0 2px 8px rgba(21,101,192,0.3)',
          '&:hover': { boxShadow: '0 4px 16px rgba(21,101,192,0.4)', transform: 'translateY(-1px)' },
        },
        outlinedError: {
          '&:hover': { backgroundColor: 'rgba(211,47,47,0.06)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
          transition: 'box-shadow 0.25s ease, transform 0.25s ease',
          '&:hover': { boxShadow: '0 8px 28px rgba(0,0,0,0.13)', transform: 'translateY(-3px)' },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 8 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { boxShadow: '0 1px 0 #E2E8F0', backdropFilter: 'blur(8px)' },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: { borderRadius: 8, margin: '2px 8px', width: 'calc(100% - 16px)' },
      },
    },
  },
})

export default theme
