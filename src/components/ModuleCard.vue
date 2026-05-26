<template>
  <content
    class="w-full p-4 border-2 border-solid rounded-4xl hover-element"
    @click="router.push(route)"
  >
    <span
      v-if="img"
      class="mb-4 flex h-32 w-32 items-center justify-center rounded-lg bg-surface-0 dark:bg-surface-800 shadow mx-auto"
    >
      <img :src="base + 'assets/' + img" :alt="title.toLowerCase() + '-img'" />
    </span>
    <div class="flex flex-col gap-1">
      <div class="text-surface-900 dark:text-surface-0 text-xl font-medium leading-tight">
        {{ props.title }}
      </div>
    </div>
  </content>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const base = import.meta.env.BASE_URL;

const props = defineProps<{
  title: string;
  img: string | undefined;
  route: string;
}>();

const router = useRouter();
</script>
