import axios from 'axios';

const API_BASE_URL = 'http://localhost:5052/api'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Employee API
export const employeeAPI = {
  getAll: () => api.get('/employee'),
  getById: (id) => api.get(`/employee/${id}`),
  create: (employee) => api.post('/employee', employee),
  update: (id, employee) => api.put(`/employee/${id}`, employee),
  delete: (id) => api.delete(`/employee/${id}`),
};

// Meeting API
export const meetingAPI = {
  getAll: () => api.get('/Meeting'),
  getById: (id) => api.get(`/Meeting/${id}`),
  create: (meeting) => api.post('/Meeting', meeting),
  update: (id, meeting) => api.put(`/Meeting/${id}`, meeting),
  delete: (id) => api.delete(`/Meeting/${id}`),
  getByEmployee: (employeeId) => api.get(`/Meeting/employee/${employeeId}`),
  getByRoom: (roomId) => api.get(`/Meeting/room/${roomId}`),

  getEmployees: () => api.get('/Employee'),
  getRooms: () => api.get('/Room'),
  getEquipments: () => api.get('/Equipment'),
  getSupportUnits: () => api.get('/SupportUnit'),
};

// Room API
export const roomAPI = {
  getAll: () => api.get('/room'),
  getById: (id) => api.get(`/room/${id}`),
  create: (room) => api.post('/room', room),
  update: (id, room) => api.put(`/room/${id}`, room),
  delete: (id) => api.delete(`/room/${id}`),
};

// Equipment API
export const equipmentAPI = {
  getAll: () => api.get('/equipment'),
  getById: (id) => api.get(`/equipment/${id}`),
  create: (equipment) => api.post('/equipment', equipment),
  update: (id, equipment) => api.put(`/equipment/${id}`, equipment),
  delete: (id) => api.delete(`/equipment/${id}`),
};

// SupportUnit API
export const supportUnitAPI = {
  getAll: () => api.get('/supportunit'),
  getById: (id) => api.get(`/supportunit/${id}`),
  create: (unit) => api.post('/supportunit', unit),
  update: (id, unit) => api.put(`/supportunit/${id}`, unit),
  delete: (id) => api.delete(`/supportunit/${id}`),
};

export default api;