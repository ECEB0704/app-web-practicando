// src/commerce/infrastructure/services/book.service.js
import axios from "axios";

// Si Vite no lee el .env, esto lo salva
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://potterapi-fedeperin.vercel.app/es";
const booksEndpoint = import.meta.env.VITE_BOOKS_ENDPOINT_PATH || "/books";

const http = axios.create({
    baseURL: apiBaseUrl
});

export class BookService {
    getBooks() {
        return http.get(`${booksEndpoint}`);
    }
}