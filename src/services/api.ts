import { AdminStats, ICategory, IEvent, IRegistration, IUser } from '../types';

const TOKEN_KEY = 'eventease_auth_token';

export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
};

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = authStorage.getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`/api${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API request failed');
  }

  return data as T;
}

export const api = {
  // Auth
  register: (payload: { fullName: string; email: string; phone: string; password?: string; role?: string }) =>
    fetchApi<{ message: string; token: string; user: IUser }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password?: string; role?: string }) =>
    fetchApi<{ message: string; token: string; user: IUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getMe: () => fetchApi<{ user: IUser }>('/auth/me'),

  // Events
  getEvents: (params?: { category?: string; search?: string; location?: string; date?: string; organizerId?: string; status?: string }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val) query.append(key, val);
      });
    }
    const qStr = query.toString();
    return fetchApi<IEvent[]>(`/events${qStr ? `?${qStr}` : ''}`);
  },

  getEventById: (id: string) => fetchApi<IEvent>(`/events/${id}`),

  createEvent: (eventData: Partial<IEvent>) =>
    fetchApi<{ message: string; event: IEvent }>('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    }),

  updateEvent: (id: string, eventData: Partial<IEvent>) =>
    fetchApi<{ message: string; event: IEvent }>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    }),

  deleteEvent: (id: string) =>
    fetchApi<{ message: string }>(`/events/${id}`, {
      method: 'DELETE',
    }),

  updateEventStatus: (id: string, status: 'approved' | 'rejected' | 'pending') =>
    fetchApi<{ message: string; event: IEvent }>(`/events/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  // Registrations
  registerForEvent: (eventId: string) =>
    fetchApi<{ message: string; registration: IRegistration }>('/registrations', {
      method: 'POST',
      body: JSON.stringify({ eventId }),
    }),

  getRegistrations: (params?: { eventId?: string; participantId?: string }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val) query.append(key, val);
      });
    }
    const qStr = query.toString();
    return fetchApi<IRegistration[]>(`/registrations${qStr ? `?${qStr}` : ''}`);
  },

  cancelRegistration: (id: string) =>
    fetchApi<{ message: string }>(`/registrations/${id}`, {
      method: 'DELETE',
    }),

  // Categories
  getCategories: () => fetchApi<ICategory[]>('/categories'),

  createCategory: (categoryData: { name: string; description: string; icon?: string }) =>
    fetchApi<{ message: string; category: ICategory }>('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    }),

  // Users
  getUsers: () => fetchApi<IUser[]>('/users'),

  updateUser: (id: string, userData: Partial<IUser>) =>
    fetchApi<{ message: string; user: IUser }>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  deleteUser: (id: string) =>
    fetchApi<{ message: string }>(`/users/${id}`, {
      method: 'DELETE',
    }),

  // Admin
  getAdminStats: () => fetchApi<AdminStats>('/admin/dashboard'),
};
