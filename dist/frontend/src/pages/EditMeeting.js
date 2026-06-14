import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Container, Paper, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { getMeeting, getGroups, updateMeeting } from '../api/api';
import MeetingForm from '../components/MeetingForm';
import { toInputFormat } from '../utils';
export default function EditMeeting() {
    const { id } = useParams();
    const [groups, setGroups] = useState([]);
    const [initial, setInitial] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        Promise.all([getGroups(), getMeeting(Number(id))])
            .then(([gr, mr]) => {
            setGroups(gr.data);
            const m = mr.data;
            setInitial({
                group_id: m.group_id,
                title: m.title,
                start_time: toInputFormat(m.start_time),
                end_time: toInputFormat(m.end_time),
                location: m.location,
                notes: m.notes,
            });
        })
            .catch(() => setError('שגיאה בטעינת הפגישה'));
    }, [id]);
    const handleSubmit = async (data) => {
        try {
            await updateMeeting(Number(id), data);
            navigate('/meetings');
        }
        catch {
            setError('שגיאה בעדכון הפגישה');
        }
    };
    if (error)
        return _jsx(Container, { sx: { mt: 4 }, children: _jsx(Alert, { severity: "error", children: error }) });
    if (!initial)
        return _jsx(Box, { sx: { textAlign: 'center', mt: 8 }, children: _jsx(CircularProgress, {}) });
    return (_jsx(Container, { maxWidth: "sm", sx: { mt: 4 }, children: _jsxs(Paper, { sx: { p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }, children: [_jsx(Typography, { variant: "h5", fontWeight: 700, color: "primary", gutterBottom: true, children: "\u05E2\u05D3\u05DB\u05D5\u05DF \u05E4\u05D2\u05D9\u05E9\u05D4" }), error && _jsx(Alert, { severity: "error", sx: { mb: 2 }, children: error }), _jsx(MeetingForm, { groups: groups, initial: initial, onSubmit: handleSubmit, submitLabel: "\u05E2\u05D3\u05DB\u05DF \u05E4\u05D2\u05D9\u05E9\u05D4" })] }) }));
}
//# sourceMappingURL=EditMeeting.js.map