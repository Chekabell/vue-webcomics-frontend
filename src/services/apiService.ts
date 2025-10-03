import axios from 'axios'
import type {ApiError} from '@/types/api'

const apiClient = axios.create({
  baseURL: import.meta.env?.VITE_APP_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if(token){
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) =>{
    return Promise.reject(error)
  }
)

apiClient.interceptors.response.use(
  (response) => {
    // Обрабатываем успешные ответы
    return response
  },
   (error) =>{
    let userMessage = "";
    if (error.response) {
      userMessage = error.response.data.message;
    } else if (error.request) {
      userMessage = 'Network error - please check your connection';
    } else{
      userMessage = 'Unexpected error';
    }

    const enchancedError : ApiError = {
      ...error,
      userMessage: userMessage
    }

    return Promise.reject(enchancedError);
  }
)

export { apiClient }
