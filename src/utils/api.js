import axios from "axios"

const BASE_API_URL = import.meta.env.VITE_API_URL || "http://localhost:6775/mern"

// create axios instant
const api = axios.create({
    baseURL: BASE_API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

// request interceptors to add auth
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
},
    (error) => {
        return Promise.reject(error)
    }
)

// response interceptors to handle error
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            sessionStorage.removeItem("token")
            sessionStorage.removeItem("user")
            // window.location.href = "/login"
        }
        return Promise.reject(error)
    }
)

export default api ;