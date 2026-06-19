import api, { unwrap } from './axios';

export const myReservations = () => api.get('/api/reservations/my').then(unwrap);
export const listReservations = (params) => api.get('/api/reservations', { params }).then(unwrap);
export const createReservation = (payload) => api.post('/api/reservations', payload).then(unwrap);
export const createRecurringReservation = (payload) => api.post('/api/reservations/recurring', payload).then(unwrap);
export const checkinReservation = (id) => api.post(`/api/reservations/${id}/checkin`).then(unwrap);
export const cancelReservation = (id) => api.delete(`/api/reservations/${id}`).then(unwrap);
export const pendingApprovals = () => api.get('/api/approvals/pending').then(unwrap);
export const approveReservation = (id) => api.post(`/api/approvals/${id}/approve`).then(unwrap);
export const rejectReservation = (id, adminNote) => api.post(`/api/approvals/${id}/reject`, { adminNote }).then(unwrap);
