import api, { unwrap } from './axios';

export const listRooms = () => api.get('/api/rooms').then(unwrap);
export const getRoom = (id) => api.get(`/api/rooms/${id}`).then(unwrap);
export const saveRoom = (payload, id) => (id ? api.put(`/api/rooms/${id}`, payload) : api.post('/api/rooms', payload)).then(unwrap);
export const deleteRoom = (id) => api.delete(`/api/rooms/${id}`).then(unwrap);
export const roomAvailability = (id, date) => api.get(`/api/rooms/${id}/availability`, { params: { date } }).then(unwrap);
