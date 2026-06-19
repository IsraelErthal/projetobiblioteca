import { format } from 'date-fns';

export const formatDateTime = (value) => (value ? format(new Date(value), 'dd/MM/yyyy HH:mm') : '-');
export const dateParam = (date = new Date()) => format(date, 'yyyy-MM-dd');
