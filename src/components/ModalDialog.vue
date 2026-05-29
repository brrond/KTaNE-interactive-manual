<template>
  <Dialog
    v-model:visible="model"
    modal
    :header="props.header"
    :style="{ width: '50rem' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
  >
    <slot></slot>
  </Dialog>
</template>

<script setup lang="ts">
import { Dialog } from "primevue";

const model = defineModel<boolean>();
const props = defineProps<{
  header: string;
}>();
</script>
