import BatteryIdentificationReference from "@/appendix/BatteryIdentificationReference.vue";
import IndicatorIdentificationReference from "@/appendix/IndicatorIdentificationReference.vue";
import PortIdentificationReference from "@/appendix/PortIdentificationReference.vue";
import Button from "@/module/Button.vue";
import CapacitorDischarge from "@/module/CapacitorDischarge.vue";
import ComplicatedWires from "@/module/ComplicatedWires.vue";
import Keypads from "@/module/Keypads.vue";
import Knobs from "@/module/Knobs.vue";
import Maze from "@/module/Maze.vue";
import Memory from "@/module/Memory.vue";
import MorseCode from "@/module/MorseCode.vue";
import Passwords from "@/module/Passwords.vue";
import SimonSays from "@/module/SimonSays.vue";
import VentingGas from "@/module/VentingGas.vue";
import WhosOnFirst from "@/module/WhosOnFirst.vue";
import Wires from "@/module/Wires.vue";
import WireSequences from "@/module/WireSequences.vue";
import Home from "@/page/Home.vue";
import NotFound from "@/page/NotFound.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home },
    { path: "/wires", component: Wires },
    { path: "/button", component: Button },
    { path: "/simon-says", component: SimonSays },
    { path: "/wire-sequence", component: WireSequences },
    { path: "/complicated-wires", component: ComplicatedWires },
    { path: "/passwords", component: Passwords },
    { path: "/whos-on-first", component: WhosOnFirst },
    { path: "/memory", component: Memory },
    { path: "/keypads", component: Keypads },
    { path: "/morse-code", component: MorseCode },
    { path: "/maze", component: Maze },
    { path: "/venting-gas", component: VentingGas },
    { path: "/capacitor-discharge", component: CapacitorDischarge },
    { path: "/knobs", component: Knobs },

    {
      path: "/appendix-indicator-identification-reference",
      component: IndicatorIdentificationReference,
    },
    {
      path: "/appendix-battery-identification-reference",
      component: BatteryIdentificationReference,
    },
    {
      path: "/appendix-port-identification-reference",
      component: PortIdentificationReference,
    },

    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
});

export default router;
