import axios from 'axios'
import { getOrCreateSessionId } from '@/utils/session'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const sessionId = getOrCreateSessionId()
  config.headers['X-Session-Id'] = sessionId
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)

export default api
