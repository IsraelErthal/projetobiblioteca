import api, { unwrap } from './axios';

export const listUsers = (params) => api.get('/api/users', { params }).then(unwrap);
export const getUser = (id) => api.get(`/api/users/${id}`).then(unwrap);
export const deleteUser = (id) => api.delete(`/api/users/${id}`).then(unwrap);
