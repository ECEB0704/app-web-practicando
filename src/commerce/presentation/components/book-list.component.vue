<script setup>
import BookCard from './book-card.component.vue';
defineProps({ books: { type: Array, required: true } });
</script>

<template>
  <div class="grid p-3">
    <div v-for="book in books" :key="book.title" class="col-12 md:col-6 lg:col-3">
      <book-card :book="book" />
    </div>
  </div>
</template>