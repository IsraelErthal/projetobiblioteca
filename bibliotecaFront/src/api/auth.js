import api, { unwrap } from './axios';

export const login = (payload) => api.post('/api/auth/login', payload).then(unwrap);
export const register = (payload) => api.post('/api/auth/register', payload).then(unwrap);
export const me = () => api.get('/api/users/me').then(unwrap);
