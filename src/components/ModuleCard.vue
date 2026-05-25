<template>
  <div class="w-full p-4 border-2 border-solid rounded-4xl">
    <span
      class="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-surface-0 dark:bg-surface-800 shadow mx-auto"
    >
      <i
        class="pi text-2xl! lg:text-3xl! text-primary-500 dark:text-primary-400"
        :class="props.icon"
      />
    </span>
    <div class="flex flex-col gap-1">
      <div class="text-surface-900 dark:text-surface-0 text-xl font-medium leading-tight">
        {{ props.title }}
      </div>
      <p class="text-surface-500 dark:text-surface-400 leading-normal">{{ props.subtitle }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  icon: string;
  title: string;
  subtitle: string;
}>();
</script>
