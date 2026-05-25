<template>
  <div class="card">
    <Menubar :model="items" />
  </div>
</template>

<script setup lang="ts">
import { Menubar } from "primevue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const items = ref([
  {
    label: "Home",
    icon: "pi pi-home",
    command: () => {
      router.push("/");
    },
  },
  {
    label: "Modules",
    icon: "pi pi-server",
    items: [
      {
        label: "Placeholder 1",
        icon: "pi pi-pencil",
        command: () => {
          console.log("some");
          router.push("/some");
        },
      },
      {
        label: "Placeholder 2",
        icon: "pi pi-pencil",
      },
    ],
  },
]);
</script>
