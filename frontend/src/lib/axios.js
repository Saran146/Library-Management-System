
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const allowedDomains = [
  'http://localhost:5000',
  API_URL.replace(/\/$/, '')
]

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true
})

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL)

  if (!allowedDomains.includes(requestUrl.origin)) {
    return Promise.reject(new Error('Domain is not allowed'))
  }

  return config
})

export default api
