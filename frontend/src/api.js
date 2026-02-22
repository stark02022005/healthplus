import axios from 'axios';

const API = axios.create({ 
  baseURL: 'http://localhost:5000/api' 
});

// Automatically attach login token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const patientLogin = (data) => API.post('/auth/patient/login', data);
export const patientRegister = (data) => API.post('/auth/patient/register', data);
export const doctorLogin = (data) => API.post('/auth/doctor/login', data);

// Queue
export const getQueue = (doctorId) => API.get(`/queue/${doctorId}`);
export const joinQueue = (data) => API.post('/queue/join', data);
export const callNext = (id, doctorId) => API.patch(`/queue/${id}/call-next`, { doctorId });
export const submitSymptoms = (id, data) => API.patch(`/queue/${id}/symptoms`, data);

// Visits
export const getPatientVisits = (patientId) => API.get(`/visits/patient/${patientId}`);
export const startNewVisit = (data) => API.post('/visits', data);
export const updateNotes = (id, notes) => API.patch(`/visits/${id}/notes`, { notes });

// Prescriptions
export const getVisitPrescriptions = (visitId) => API.get(`/prescriptions/visit/${visitId}`);
export const addPrescription = (data) => API.post('/prescriptions', data);
export const toggleDose = (id, date) => API.patch(`/prescriptions/${id}/toggle-dose`, { date });