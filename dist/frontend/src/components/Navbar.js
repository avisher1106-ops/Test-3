import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import { Link, useLocation } from 'react-router-dom';
const links = [
    { to: '/', label: 'בית' },
    { to: '/meetings', label: 'פגישות' },
    { to: '/add', label: 'פגישה חדשה' },
    { to: '/about', label: 'אודות' },
];
export default function Navbar() {
    const { pathname } = useLocation();
    return (_jsx(AppBar, { position: "sticky", elevation: 1, children: _jsxs(Toolbar, { children: [_jsx(GroupsIcon, { sx: { mr: 1 } }), _jsx(Typography, { variant: "h6", fontWeight: 700, sx: { flexGrow: 1 }, children: "\u05DE\u05E0\u05D4\u05DC \u05E4\u05D2\u05D9\u05E9\u05D5\u05EA" }), _jsx(Box, { sx: { display: 'flex', gap: 0.5, flexWrap: 'wrap' }, children: links.map(({ to, label }) => (_jsx(Button, { color: "inherit", component: Link, to: to, sx: {
                            fontWeight: pathname === to ? 700 : 400,
                            borderBottom: pathname === to ? '2px solid white' : '2px solid transparent',
                            borderRadius: 0,
                            px: 1.5,
                        }, children: label }, to))) })] }) }));
}
//# sourceMappingURL=Navbar.js.map