import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const paletteAPI = {
  getAll: () => api.get('/palettes'),
  getById: (id) => api.get(`/palettes/${id}`),
  create: (paletteData) => api.post('/palettes', paletteData),
};

export default api;