
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BE_SIAKAD_URL,
});

export default api;