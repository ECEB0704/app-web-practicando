<script setup>
/**
 * Footer Content Component
 * @author [Tu Nombre y Apellido]
 */
const developerName = "[Tu Nombre y Apellido]";
const developerCode = "[Tu Código]";
</script>

<template>
  <footer class="p-4 bg-primary-900 text-white mt-5">
    <div class="flex flex-column align-items-center">
      <p>{{ $t('footer.copyright') }}</p>
      <p>{{ $t('footer.author', { name: developerName, code: developerCode }) }}</p>
    </div>
  </footer>
</template>