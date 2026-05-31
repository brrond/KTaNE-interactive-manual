import Button from "@/module/Button.vue";
import Wires from "@/module/Wires.vue";
import Home from "@/page/Home.vue";
import NotFound from "@/page/NotFound.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home },
    { path: "/wires", component: Wires },
    { path: "/button", component: Button },
    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
});

export default router;
