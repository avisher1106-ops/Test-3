import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './pages/About'
import AddMeeting from './pages/AddMeeting'
import EditMeeting from './pages/EditMeeting'
import Home from './pages/Home'
import Meetings from './pages/Meetings'
import theme from './theme'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />
        <Box sx={{ minHeight: 'calc(100vh - 64px)', bgcolor: 'background.default', pb: 6 }}>
          <Routes>
            <Route path="/"         element={<Home />} />
            <Route path="/meetings" element={<Meetings />} />
            <Route path="/add"      element={<AddMeeting />} />
            <Route path="/edit/:id" element={<EditMeeting />} />
            <Route path="/about"    element={<About />} />
          </Routes>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  )
}
