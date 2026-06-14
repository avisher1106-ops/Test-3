import axios from 'axios';
const api = axios.create({ baseURL: '/' });
export const getGroups = () => api.get('/groups');
export const getMeetingsByGroup = (groupId) => api.get(`/meetings/group/${groupId}`);
export const getMeeting = (id) => api.get(`/meetings/${id}`);
export const addMeeting = (data) => api.post('/meetings', data);
export const updateMeeting = (id, data) => api.put(`/meetings/${id}`, data);
export const deleteMeeting = (id) => api.delete(`/meetings/${id}`);
//# sourceMappingURL=api.js.map