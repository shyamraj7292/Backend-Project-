import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

let token = null;

export const setToken = (newToken) => {
  token = newToken;
  if (token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common.Authorization;
  }
};

const getAuthHeaders = () => (token ? { Authorization: `Bearer ${token}` } : {});

export const register = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/auth/register`, data);
  return response.data;
};

export const login = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/auth/login`, data);
  return response.data;
};

export const fetchMe = async () => {
  const response = await axios.get(`${API_BASE_URL}/auth/me`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const getTasks = async () => {
  const response = await axios.get(`${API_BASE_URL}/tasks`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const createTask = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/tasks`, data, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const updateTask = async (id, data) => {
  const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, data, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/tasks/${id}`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

