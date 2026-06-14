import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Alert, Box, Button, Card, CardActions, CardContent, Chip, CircularProgress, Container, FormControl, Grid, InputLabel, MenuItem, Select, Typography, } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useNavigate } from 'react-router-dom';
import { deleteMeeting, getGroups, getMeetingsByGroup } from '../api/api';
import { formatDate, formatDuration, isFuture } from '../utils';
export default function Meetings() {
    const [groups, setGroups] = useState([]);
    const [meetings, setMeetings] = useState([]);
    const [groupId, setGroupId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        getGroups().then(r => setGroups(r.data)).catch(() => setError('שגיאה בטעינת הקבוצות'));
    }, []);
    const handleGroupChange = async (id) => {
        setGroupId(id);
        setLoading(true);
        setError('');
        try {
            const r = await getMeetingsByGroup(id);
            setMeetings(r.data);
        }
        catch {
            setError('שגיאה בטעינת הפגישות');
        }
        finally {
            setLoading(false);
        }
    };
    const handleDelete = async (id) => {
        if (!confirm('האם למחוק פגישה זו?'))
            return;
        try {
            await deleteMeeting(id);
            setMeetings(m => m.filter(x => x.id !== id));
        }
        catch {
            setError('שגיאה במחיקת הפגישה');
        }
    };
    return (_jsxs(Container, { maxWidth: "lg", sx: { mt: 4 }, children: [_jsx(Typography, { variant: "h4", fontWeight: 700, color: "primary", gutterBottom: true, children: "\u05E4\u05D2\u05D9\u05E9\u05D5\u05EA \u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7" }), _jsxs(FormControl, { sx: { mb: 4, minWidth: 300 }, children: [_jsx(InputLabel, { children: "\u05D1\u05D7\u05E8 \u05E7\u05D1\u05D5\u05E6\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7" }), _jsx(Select, { value: groupId, label: "\u05D1\u05D7\u05E8 \u05E7\u05D1\u05D5\u05E6\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7", onChange: e => handleGroupChange(e.target.value), children: groups.map(g => _jsx(MenuItem, { value: g.id, children: g.name }, g.id)) })] }), error && _jsx(Alert, { severity: "error", sx: { mb: 2 }, children: error }), loading && _jsx(Box, { sx: { textAlign: 'center', py: 6 }, children: _jsx(CircularProgress, {}) }), !loading && groupId && meetings.length === 0 && (_jsx(Alert, { severity: "info", children: "\u05D0\u05D9\u05DF \u05E4\u05D2\u05D9\u05E9\u05D5\u05EA \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D6\u05D5" })), _jsx(Grid, { container: true, spacing: 3, children: meetings.map(m => {
                    const future = isFuture(m.start_time);
                    const accent = future ? '#E65100' : '#2E7D32';
                    const bg = future ? '#FFF3E0' : '#E8F5E9';
                    return (_jsx(Grid, { item: true, xs: 12, sm: 6, md: 4, children: _jsxs(Card, { sx: { height: '100%', display: 'flex', flexDirection: 'column', borderTop: `4px solid ${accent}`, bgcolor: bg }, children: [_jsxs(CardContent, { sx: { flexGrow: 1 }, children: [_jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5, gap: 1 }, children: [_jsx(Typography, { variant: "h6", fontWeight: 600, sx: { lineHeight: 1.3 }, children: m.title }), _jsx(Chip, { label: future ? 'עתידית' : 'עברה', size: "small", sx: { bgcolor: accent, color: '#fff', fontWeight: 600, flexShrink: 0 } })] }), _jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5, color: 'text.secondary' }, children: [_jsx(AccessTimeIcon, { fontSize: "small" }), _jsx(Typography, { variant: "body2", children: formatDate(m.start_time) })] }), _jsxs(Typography, { variant: "body2", fontWeight: 500, color: "text.secondary", sx: { mb: 1 }, children: ["\u23F1 \u05DE\u05E9\u05DA: ", formatDuration(m.start_time, m.end_time)] }), m.location && (_jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', mb: 0.5 }, children: [_jsx(LocationOnIcon, { fontSize: "small" }), _jsx(Typography, { variant: "body2", children: m.location })] })), m.notes && (_jsx(Typography, { variant: "body2", color: "text.secondary", sx: { mt: 1, fontStyle: 'italic' }, children: m.notes }))] }), _jsxs(CardActions, { sx: { justifyContent: 'flex-end', gap: 1, px: 2, pb: 2 }, children: [_jsx(Button, { size: "small", startIcon: _jsx(EditIcon, {}), onClick: () => navigate(`/edit/${m.id}`), children: "\u05E2\u05D3\u05DB\u05DF" }), _jsx(Button, { size: "small", color: "error", startIcon: _jsx(DeleteIcon, {}), onClick: () => handleDelete(m.id), children: "\u05DE\u05D7\u05E7" })] })] }) }, m.id));
                }) })] }));
}
//# sourceMappingURL=Meetings.js.map