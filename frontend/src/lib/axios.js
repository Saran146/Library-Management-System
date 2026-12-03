
import axios from 'axios'

const allowedDomains = [
  'http://localhost:5000'
]

const api = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL)

  if (!allowedDomains.includes(requestUrl.origin)) {
    return Promise.reject(new Error('Domain is not allowed'))
  }

  return config
})

export default api
