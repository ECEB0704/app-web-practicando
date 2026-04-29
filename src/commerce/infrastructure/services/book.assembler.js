import {Book} from "../../domain/model/book.entity.js";

export class BookAssembler {
    static toEntitiesFromResponse(response) {
        // Log para que veas en la consola qué está llegando realmente
        console.log("Revisando datos en el Assembler:", response.data);

        // Forzamos a que 'data' sea un array.
        // Si response.data es el array, lo usa. Si no, busca dentro.
        const data = Array.isArray(response.data) ? response.data : [];

        if (data.length === 0) {
            console.error("¡Ojo! No se encontró un array en response.data");
            return [];
        }

        return data.map(item => new Book({
            title: item.title,
            originalTitle: item.originalTitle,
            description: item.description,
            pages: item.pages,
            cover: item.cover || item.image // Algunos proveedores cambian el nombre del campo
        }));
    }
}