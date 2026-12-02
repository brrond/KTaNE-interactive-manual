<template>
  <div class="card">
    <Menubar :model="items">
      <template #item="{ item, props, hasSubmenu }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
          <a v-ripple :href="href" v-bind="props.action" @click="navigate">
            <img v-if="item.img" :src="base + 'assets/' + item.img" class="h-16" />
            <span v-else-if="item.icon" :class="item.icon" />
            <span>{{ item.label }}</span>
          </a>
        </router-link>
        <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
          <img v-if="item.img" :src="base + 'assets/' + item.img" class="h-16" />
          <span v-else-if="item.icon" :class="item.icon" />
          <span>{{ item.label }}</span>
          <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
        </a>
      </template>
      <template #end>
        <a :href="github.route" class="px-2">
          <span :class="github.icon" class="px-1" />
          <span>{{ github.label }}</span>
        </a>
      </template>
    </Menubar>
  </div>
</template>

<script setup lang="ts">
import { base, useModulesStore } from "@/stores/modules";
import { Menubar } from "primevue";
import { ref } from "vue";

const store = useModulesStore();

const items = ref([
  {
    label: "Home",
    icon: "pi pi-home",
    route: "/",
  },
  {
    label: "Modules",
    icon: "pi pi-list",
    items: store.menuItems,
  },
  {
    label: "Appendix",
    icon: "pi pi-book",
    items: store.appendixMenuItems,
  },
]);

const github = ref({
  label: "GitHub",
  icon: "pi pi-github",
  route: "https://github.com/brrond/KTaNE-interactive-manual",
});
</script>
