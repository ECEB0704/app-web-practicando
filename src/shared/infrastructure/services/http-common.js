/**
 * Shared HTTP Common configuration
 * @summary Axios instance with base URL from environment variables
 * @author [Tu Nombre y Apellido]
 */
import axios from 'axios';

const http = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-type': 'application/json'
    }
});

export default http;