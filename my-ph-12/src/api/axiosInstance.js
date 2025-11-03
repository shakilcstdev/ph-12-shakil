import axios from 'axios'


const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'


const instance = axios.create({ baseURL })


instance.interceptors.request.use(config => {
const token = localStorage.getItem('accessToken')
if (token) config.headers.Authorization = `Bearer ${token}`
return config
}, error => Promise.reject(error))


export default instance