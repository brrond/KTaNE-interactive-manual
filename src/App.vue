<script setup lang="ts">
import Heading from "@/components/Heading.vue";
import { reloadKey } from "./useReload";
</script>

<template>
  <Heading></Heading>
  <RouterView v-slot="{ Component }">
    <component :is="Component" :key="reloadKey"></component>
  </RouterView>
</template>

<style scoped></style>
