export const isFuture = (date) => new Date(date) > new Date();
export const formatDate = (date) => new Date(date).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' });
export const formatDuration = (start, end) => {
    const mins = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000);
    if (mins <= 0)
        return '—';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return [h && `${h}ש׳`, m && `${m}ד׳`].filter(Boolean).join(' ');
};
export const toInputFormat = (dt) => dt ? dt.replace(' ', 'T').slice(0, 16) : '';
//# sourceMappingURL=utils.js.map