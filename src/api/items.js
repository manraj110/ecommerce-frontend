import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// The function now accepts a 'filters' object
export const fetchItems = (filters = {}) => {
  // Convert the filters object into a URL query string
  const query = new URLSearchParams(filters).toString();
  return axios.get(`${API_URL}/items?${query}`);
};
