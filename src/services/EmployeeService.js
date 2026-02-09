import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const listEmployees = () =>
  axios.get(`${API_BASE_URL}/employees`);

export const createEmployee = (employee) =>
  axios.post(`${API_BASE_URL}/employees`, employee);

export const getEmployee = (employeeId) =>
  axios.get(`${API_BASE_URL}/employees/${employeeId}`);

export const updateEmployee = (employeeId, employee) =>
  axios.put(`${API_BASE_URL}/employees/${employeeId}`, employee);

export const deleteEmployee = (employeeId) =>
  axios.delete(`${API_BASE_URL}/employees/${employeeId}`);
