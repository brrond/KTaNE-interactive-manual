<template>
  <div class="bg-surface-0 dark:bg-surface-950 px-6 md:px-12 lg:px-20 py-20 text-center">
    <div class="flex flex-col gap-6">
      <div class="flex flex-col items-center gap-4">
        <div class="font-bold text-3xl leading-tight">
          <span class="text-surface-900 dark:text-surface-0"
            >Welcome to an interactive KTaNE Manual</span
          >
        </div>
        <div class="text-surface-500 dark:text-surface-400 leading-tight">
          This is an interactive version of
          <a href="https://bombmanual.com/">KTaNE Bomb Defusal Manual</a>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ModuleCard icon="pi-desktop" title="Some text" subtitle="Some other text"></ModuleCard>
        <ModuleCard icon="pi-lock" title="Some text" subtitle="Some other text"></ModuleCard>
        <ModuleCard icon="pi-face-smile" title="Some text" subtitle="Some other text"></ModuleCard>
        <ModuleCard icon="pi-globe" title="Some text" subtitle="Some other text"></ModuleCard>
        <ModuleCard icon="pi-github" title="Some text" subtitle="Some other text"></ModuleCard>
        <ModuleCard icon="pi-shield" title="Some text" subtitle="Some other text"></ModuleCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import ModuleCard from "@/components/ModuleCard.vue";
</script>

<style scoped></style>
