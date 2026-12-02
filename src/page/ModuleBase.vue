<template>
  <div class="bg-surface-0 dark:bg-surface-950 px-6 md:px-12 lg:px-20 py-20 text-center">
    <div class="flex flex-col gap-6">
      <div class="flex flex-col items-center gap-4">
        <div class="font-bold text-3xl leading-tight">
          <span class="text-surface-900 dark:text-surface-0">On the Subject of {{ title }}</span>
        </div>
        <button @click="reloadView()" class="text-surface-900 dark:text-surface-0 text-blue-400">
          Go back to {{ title }}
        </button>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reloadView } from "@/useReload";

const props = defineProps<{
  title: string;
}>();
</script>
