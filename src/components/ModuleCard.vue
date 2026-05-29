<template>
  <content class="group" @click="router.push(route)">
    <div class="w-full p-4 border-2 border-solid rounded-4xl group-hover:bg-orange-400">
      <span
        class="hover-element pi pi-question-circle relative left-[40%] rounded-xl"
        style="font-size: 1.5em"
        @click.stop="showHelp"
      ></span>
      <div>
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
      </div>
    </div>
    <ModalDialog v-model="dialogVisible" :header="props.help.title">
      <div v-html="props.help.body"></div>
    </ModalDialog>
  </content>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import ModalDialog from "./ModalDialog.vue";
import type { ModuleHelp } from "@/stores/modules";

const base = import.meta.env.BASE_URL;

const props = defineProps<{
  title: string;
  img: string | undefined;
  route: string;
  help: ModuleHelp;
}>();

const router = useRouter();
const dialogVisible = ref(false);

function showHelp() {
  dialogVisible.value = true;
}
</script>
