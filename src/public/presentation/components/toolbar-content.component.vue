<script setup>
import LanguageSwitcher from '../../../shared/presentation/components/language-switcher.component.vue';
</script>

<template>
  <pv-toolbar class="bg-primary border-none" style="border-radius: 0">
    <template #start>
      <div class="flex align-items-center gap-2">
        <i class="pi pi-bolt text-2xl"></i>
        <span class="font-bold text-xl">{{ $t('toolbar.title') }}</span>
      </div>
    </template>
    <template #end>
      <language-switcher />
    </template>
  </pv-toolbar>
</template>