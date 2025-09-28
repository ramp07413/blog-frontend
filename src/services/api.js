import axios from 'axios'

const API_BASE_URL = 'http://localhost:3002'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Letter API calls
export const letterAPI = {
  getAll: () => api.get('/letter'),
  getById: (id) => api.get(`/letter/${id}`),
  create: (data) => api.post('/letter', data),
  update: (id, data) => api.put(`/letter/${id}`, data),
  delete: (id) => api.delete(`/letter/${id}`),
}

// Card API calls
export const cardAPI = {
  getAll: () => api.get('/card'),
  getById: (id) => api.get(`/card/${id}`),
  create: (data) => api.post('/card', data),
  update: (id, data) => api.put(`/card/${id}`, data),
  delete: (id) => api.delete(`/card/${id}`),
}

export default api
