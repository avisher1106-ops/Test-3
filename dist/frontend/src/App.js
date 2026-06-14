import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './pages/About';
import AddMeeting from './pages/AddMeeting';
import EditMeeting from './pages/EditMeeting';
import Home from './pages/Home';
import Meetings from './pages/Meetings';
import theme from './theme';
export default function App() {
    return (_jsxs(ThemeProvider, { theme: theme, children: [_jsx(CssBaseline, {}), _jsxs(BrowserRouter, { children: [_jsx(Navbar, {}), _jsx(Box, { sx: { minHeight: 'calc(100vh - 64px)', bgcolor: 'background.default', pb: 6 }, children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/meetings", element: _jsx(Meetings, {}) }), _jsx(Route, { path: "/add", element: _jsx(AddMeeting, {}) }), _jsx(Route, { path: "/edit/:id", element: _jsx(EditMeeting, {}) }), _jsx(Route, { path: "/about", element: _jsx(About, {}) })] }) })] })] }));
}
//# sourceMappingURL=App.js.map