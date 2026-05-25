import Home from "@/page/Home.vue";
import NotFound from "@/page/NotFound.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home },
    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
});

export default router;
