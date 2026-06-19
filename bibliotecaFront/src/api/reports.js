import api, { unwrap } from './axios';

export const usageReport = (params) => api.get('/api/reports/usage', { params }).then(unwrap);
export const reservationReport = (params) => api.get('/api/reports/reservations', { params }).then(unwrap);
export const userReport = () => api.get('/api/reports/users').then(unwrap);
export const noshowReport = (params) => api.get('/api/reports/noshow', { params }).then(unwrap);
export const exportReport = (params) => api.get('/api/reports/export', { params, responseType: 'blob' });
