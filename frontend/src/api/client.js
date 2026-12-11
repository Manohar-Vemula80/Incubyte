import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || error?.message || fallback;
}

export const authApi = {
  register: async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },
  login: async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },
  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  }
};

export const eventsApi = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/events', { params });
    return data;
  },
  search: async (filters = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== '' && v !== null && v !== undefined)
    );
    const { data } = await api.get('/events/search', { params: cleanParams });
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/events', payload);
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/events/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    const { data } = await api.delete(`/events/${id}`);
    return data;
  },
  addSeats: async (id, seats) => {
    const { data } = await api.post(`/events/${id}/add-seats`, { seats });
    return data;
  }
};

export const bookingsApi = {
  bookTickets: async (eventId, tickets) => {
    const { data } = await api.post(`/events/${eventId}/book`, { tickets });
    return data;
  },
  getMyBookings: async () => {
    const { data } = await api.get('/bookings/me');
    return data;
  },
  cancelBooking: async (bookingId) => {
    const { data } = await api.post(`/bookings/${bookingId}/cancel`);
    return data;
  }
};

export default api;
