import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api", timeout: 15000, headers: { "Content-Type": "application/json" } });
api.interceptors.request.use(config => {
  const token = localStorage.getItem("shopzone_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(response=>response,error=>{
  if(error.response?.status===401 && !["/auth/login","/auth/register"].some(path=>error.config?.url?.includes(path))){
    localStorage.removeItem("shopzone_token");localStorage.removeItem("shopzone_user");
  }
  return Promise.reject(error);
});
export default api;
