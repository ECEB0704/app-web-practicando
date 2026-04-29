/**
 * @typedef {Object} BookAttributes
 * @property {string} [title]
 * @property {string} [originalTitle]
 * @property {string} [description]
 * @property {number} [pages]
 * @property {string} [cover]
 */

export class Book {
    /**
     * @param {BookAttributes} attributes
     */
    constructor({ title = '', originalTitle = '', description = '', pages = 0, cover = '' }) {
        this.title = title;
        this.originalTitle = originalTitle;
        this.description = description;
        this.pages = pages;
        this.image = cover; // Mapeamos cover a image aquí
    }
}