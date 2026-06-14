import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, Button, CircularProgress, FormControl, FormHelperText, InputLabel, MenuItem, Select, TextField, } from '@mui/material';
export default function MeetingForm({ groups, initial, onSubmit, requireFutureStart, submitLabel = 'שמור' }) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const update = (field) => (e) => {
        setForm(f => ({ ...f, [field]: e.target.value }));
        setErrors(prev => ({ ...prev, [field]: '' }));
    };
    const validate = () => {
        const errs = {};
        if (!form.group_id)
            errs.group_id = 'שדה חובה';
        if (!form.title.trim())
            errs.title = 'שדה חובה';
        if (!form.location.trim())
            errs.location = 'שדה חובה';
        if (!form.notes.trim())
            errs.notes = 'שדה חובה';
        if (!form.start_time) {
            errs.start_time = 'שדה חובה';
        }
        else if (requireFutureStart && new Date(form.start_time) <= new Date()) {
            errs.start_time = 'זמן ההתחלה חייב להיות בעתיד';
        }
        if (!form.end_time) {
            errs.end_time = 'שדה חובה';
        }
        else if (form.start_time && new Date(form.end_time) <= new Date(form.start_time)) {
            errs.end_time = 'זמן הסיום חייב להיות לאחר זמן ההתחלה';
        }
        setErrors(errs);
        return !Object.values(errs).some(Boolean);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        setLoading(true);
        try {
            await onSubmit(form);
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs(Box, { component: "form", onSubmit: handleSubmit, noValidate: true, sx: { display: 'flex', flexDirection: 'column', gap: 2.5 }, children: [_jsxs(FormControl, { required: true, error: !!errors.group_id, children: [_jsx(InputLabel, { children: "\u05E7\u05D1\u05D5\u05E6\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7" }), _jsx(Select, { value: form.group_id, label: "\u05E7\u05D1\u05D5\u05E6\u05EA \u05E4\u05D9\u05EA\u05D5\u05D7", onChange: update('group_id'), children: groups.map(g => _jsx(MenuItem, { value: g.id, children: g.name }, g.id)) }), errors.group_id && _jsx(FormHelperText, { children: errors.group_id })] }), _jsx(TextField, { label: "\u05DB\u05D5\u05EA\u05E8\u05EA \u05D4\u05E4\u05D2\u05D9\u05E9\u05D4", required: true, value: form.title, onChange: update('title'), error: !!errors.title, helperText: errors.title }), _jsx(TextField, { label: "\u05D6\u05DE\u05DF \u05D4\u05EA\u05D7\u05DC\u05D4", type: "datetime-local", required: true, InputLabelProps: { shrink: true }, value: form.start_time, onChange: update('start_time'), error: !!errors.start_time, helperText: errors.start_time }), _jsx(TextField, { label: "\u05D6\u05DE\u05DF \u05E1\u05D9\u05D5\u05DD", type: "datetime-local", required: true, InputLabelProps: { shrink: true }, value: form.end_time, onChange: update('end_time'), error: !!errors.end_time, helperText: errors.end_time }), _jsx(TextField, { label: "\u05DE\u05D9\u05E7\u05D5\u05DD", required: true, value: form.location, onChange: update('location'), error: !!errors.location, helperText: errors.location }), _jsx(TextField, { label: "\u05D4\u05E2\u05E8\u05D5\u05EA", multiline: true, rows: 3, required: true, value: form.notes, onChange: update('notes'), error: !!errors.notes, helperText: errors.notes }), _jsx(Button, { type: "submit", variant: "contained", size: "large", disabled: loading, sx: { mt: 1 }, children: loading ? _jsx(CircularProgress, { size: 22, color: "inherit" }) : submitLabel })] }));
}
//# sourceMappingURL=MeetingForm.js.map