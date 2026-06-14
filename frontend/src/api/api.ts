import axios from 'axios'
import type { MeetingFormData } from '../types'

const api = axios.create({ baseURL: '/' })

export const getGroups = () => api.get('/groups')
export const getMeetingsByGroup = (groupId: number) => api.get(`/meetings/group/${groupId}`)
export const getMeeting = (id: number) => api.get(`/meetings/${id}`)
export const addMeeting = (data: MeetingFormData) => api.post('/meetings', data)
export const updateMeeting = (id: number, data: MeetingFormData) => api.put(`/meetings/${id}`, data)
export const deleteMeeting = (id: number) => api.delete(`/meetings/${id}`)
