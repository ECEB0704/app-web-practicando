import { reactive } from "vue";
import { BookService } from "../infrastructure/services/book.service.js";
import { BookAssembler } from "../infrastructure/services/book.assembler.js";

const bookService = new BookService();

/**
 * Application-layer store for commerce
 * @author [Tu Nombre y Apellido]
 */
export const commerceStore = reactive({
    books: [],
    errors: [],

    loadBooks() {
        this.errors = [];
        bookService.getBooks()
            .then(response => {
                // Pasamos 'response' completo, el Assembler se encarga del resto
                this.books = BookAssembler.toEntitiesFromResponse(response);
                console.log("Books loaded into store:", this.books);
            })
            .catch(error => {
                console.error("Store Error:", error);
                this.errors.push(error);
            });
    }
});