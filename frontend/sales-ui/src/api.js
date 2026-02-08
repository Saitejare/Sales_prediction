import axios from "axios";

const API = "http://localhost:5000";

export const predictSales = (data) => {
  return axios.post(`${API}/predict`, data);
};

export const getDashboard = () => {
  return axios.get(`${API}/dashboard`);
};
