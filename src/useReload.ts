import { ref } from "vue";

export const reloadKey = ref(0);
export function reloadView() {
  reloadKey.value++;
}
