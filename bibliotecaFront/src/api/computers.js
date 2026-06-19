import api, { unwrap } from './axios';

export const listComputers = () => api.get('/api/computers').then(unwrap);
export const getComputer = (id) => api.get(`/api/computers/${id}`).then(unwrap);
export const saveComputer = (payload, id) => (id ? api.put(`/api/computers/${id}`, payload) : api.post('/api/computers', payload)).then(unwrap);
export const deleteComputer = (id) => api.delete(`/api/computers/${id}`).then(unwrap);
export const computerAvailability = (id, date) => api.get(`/api/computers/${id}/availability`, { params: { date } }).then(unwrap);
