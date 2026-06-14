import { createTheme } from '@mui/material/styles';
const theme = createTheme({
    direction: 'rtl',
    palette: {
        primary: { main: '#1565C0' },
        secondary: { main: '#E65100' },
        background: { default: '#F5F7FA', paper: '#FFFFFF' },
        text: { primary: '#212121', secondary: '#616161' },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
        MuiCard: { styleOverrides: { root: { boxShadow: '0 2px 12px rgba(0,0,0,0.08)' } } },
        MuiPaper: { styleOverrides: { root: { boxShadow: 'none' } } },
    },
});
export default theme;
//# sourceMappingURL=theme.js.map