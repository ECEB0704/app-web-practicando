<script setup>
import { ref, onMounted } from 'vue';

// 1. IMPORTAR LOS SERVICIOS Y EL ASSEMBLER
import { BookService } from './commerce/infrastructure/services/book.service.js';
import { BookAssembler } from './commerce/infrastructure/services/book.assembler.js';

// 2. IMPORTAR LOS COMPONENTES (Verifica que las rutas sean exactas)
import ToolbarContent from './public/presentation/components/toolbar-content.component.vue';
import FooterContent from './public/presentation/components/footer-content.component.vue';
import BookList from './commerce/presentation/components/book-list.component.vue';

// 3. VARIABLES REACTIVAS
const books = ref([]);
const bookService = new BookService();

onMounted(async () => {
  try {
    const response = await bookService.getBooks();
    // Como ya viste el Array(8) en tu consola, esto ahora funcionará:
    books.value = BookAssembler.toEntitiesFromResponse(response);
  } catch (error) {
    console.error("Error al cargar libros:", error);
  }
});

const openCrisol = () => {
  window.open('https://www.crisol.com.pe', '_blank');
};
</script>

<template>
  <div class="min-h-screen flex flex-column">
    <toolbar-content />

    <main class="flex-grow-1 p-4">
      <div class="flex justify-content-between align-items-center mb-4 px-3">
        <h1 class="text-4xl font-bold m-0" aria-label="Library Books">{{ $t('library.title') }}</h1>
        <pv-button
            :label="$t('library.search_button')"
            icon="pi pi-external-link"
            @click="openCrisol" />
      </div>

      <book-list :books="books" />

      <div v-if="books.length === 0" class="text-center p-8">
        <i class="pi pi-spin pi-spinner text-4xl mb-3"></i>
        <p>Cargando magia...</p>
      </div>
    </main>

    <footer-content />
  </div>
</template>