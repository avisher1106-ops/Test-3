import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Alert, Container, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { addMeeting, getGroups } from '../api/api';
import MeetingForm from '../components/MeetingForm';
const EMPTY = { group_id: '', title: '', start_time: '', end_time: '', location: '', notes: '' };
export default function AddMeeting() {
    const [groups, setGroups] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        getGroups().then(r => setGroups(r.data)).catch(() => setError('שגיאה בטעינת הקבוצות'));
    }, []);
    const handleSubmit = async (data) => {
        try {
            await addMeeting(data);
            navigate('/meetings');
        }
        catch {
            setError('שגיאה בהוספת הפגישה');
        }
    };
    return (_jsx(Container, { maxWidth: "sm", sx: { mt: 4 }, children: _jsxs(Paper, { sx: { p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }, children: [_jsx(Typography, { variant: "h5", fontWeight: 700, color: "primary", gutterBottom: true, children: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05D2\u05D9\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4" }), error && _jsx(Alert, { severity: "error", sx: { mb: 2 }, children: error }), _jsx(MeetingForm, { groups: groups, initial: EMPTY, onSubmit: handleSubmit, requireFutureStart: true, submitLabel: "\u05D4\u05D5\u05E1\u05E3 \u05E4\u05D2\u05D9\u05E9\u05D4" })] }) }));
}
//# sourceMappingURL=AddMeeting.js.map