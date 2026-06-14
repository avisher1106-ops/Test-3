import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Avatar, Box, Chip, Container, Divider, Paper, Typography } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
const stack = [
    { icon: _jsx(WebIcon, {}), label: 'React + TypeScript' },
    { icon: _jsx(CodeIcon, {}), label: 'Node.js + Express' },
    { icon: _jsx(StorageIcon, {}), label: 'MySQL' },
];
export default function About() {
    return (_jsx(Container, { maxWidth: "sm", sx: { mt: 6 }, children: _jsxs(Paper, { sx: { p: 5, borderRadius: 4, border: '1px solid', borderColor: 'divider' }, children: [_jsx(Typography, { variant: "h4", fontWeight: 700, color: "primary", textAlign: "center", gutterBottom: true, children: "\u05D0\u05D5\u05D3\u05D5\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05EA" }), _jsx(Typography, { color: "text.secondary", lineHeight: 1.9, paragraph: true, children: "\u05DE\u05E2\u05E8\u05DB\u05EA \u05DC\u05E0\u05D9\u05D4\u05D5\u05DC \u05E4\u05D2\u05D9\u05E9\u05D5\u05EA \u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7 \u2013 \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D9\u05EA Full Stack \u05D4\u05DE\u05D0\u05E4\u05E9\u05E8\u05EA \u05E6\u05E4\u05D9\u05D9\u05D4, \u05D4\u05D5\u05E1\u05E4\u05D4, \u05E2\u05D3\u05DB\u05D5\u05DF \u05D5\u05DE\u05D7\u05D9\u05E7\u05D4 \u05E9\u05DC \u05E4\u05D2\u05D9\u05E9\u05D5\u05EA \u05D1\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D5\u05D7\u05D4 \u05D5\u05D0\u05D9\u05E0\u05D8\u05D5\u05D0\u05D9\u05D8\u05D9\u05D1\u05D9\u05EA. \u05D4\u05DE\u05E2\u05E8\u05DB\u05EA \u05D1\u05E0\u05D5\u05D9\u05D4 \u05E2\u05DC \u05D0\u05E8\u05DB\u05D9\u05D8\u05E7\u05D8\u05D5\u05E8\u05EA REST \u05E2\u05DD \u05EA\u05DE\u05D9\u05DB\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05D1-CRUD." }), _jsx(Box, { sx: { display: 'flex', gap: 1, flexWrap: 'wrap', my: 2 }, children: stack.map(({ icon, label }) => (_jsx(Chip, { icon: icon, label: label, variant: "outlined", color: "primary", size: "small" }, label))) }), _jsx(Divider, { sx: { my: 3 } }), _jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 2 }, children: [_jsx(Avatar, { sx: { bgcolor: 'primary.main', width: 56, height: 56 }, children: _jsx(CodeIcon, {}) }), _jsxs(Box, { children: [_jsx(Typography, { variant: "h6", fontWeight: 600, children: "\u05E9\u05DD \u05D4\u05DE\u05EA\u05DB\u05E0\u05EA" }), _jsx(Typography, { variant: "body2", color: "text.secondary", children: "Full Stack Developer" })] })] })] }) }));
}
//# sourceMappingURL=About.js.map