<script setup>
import { Book } from "../../domain/model/book.entity.js";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
defineProps({ book: { type: Book, required: true } });
</script>

<template>
  <pv-card class="m-2 h-full flex flex-column">
    <template #header>
      <img :alt="book.title" :src="book.image" class="w-full h-20rem object-cover"/>
    </template>
    <template #title>
      {{ book.title }}
    </template>
    <template #subtitle>
      <span class="italic text-500">{{ book.originalTitle }}</span>
    </template>
    <template #content>
      <p class="text-justify overflow-hidden" style="max-height: 80px">
        {{ book.description }}
      </p>
      <p class="mt-3 font-bold">
        <i class="pi pi-book mr-2"></i> {{ book.pages }} {{ t('library.pages') }}
      </p>
    </template>
  </pv-card>
</template>