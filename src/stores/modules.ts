import { defineStore } from "pinia";
import type { MenuItem } from "primevue/menuitem";

export class Module {
  title: string;
  route: string;
  img: string;

  constructor(title: string, route: string, img: string) {
    this.title = title;
    this.route = route;
    this.img = img;
  }
}

export const useModulesStore = defineStore("modules", {
  state: () => {
    return {
      modules: [
        new Module("Wires", "wires", "wires.png"),
        new Module("Button", "button", "button.png"),
        new Module("Keypad", "keypad", "keypad.png"),
        new Module("Simon Says", "simon-says", "simon-says.png"),
        new Module("Who's on First", "whos-on-first", "whos-on-first.png"),
        new Module("Memory", "memory", "memory.png"),
        new Module("Morse Code", "morse-code", "morse.png"),
        new Module("Complicated Wires", "complicated-wires", "complicated-wires.png"),
        new Module("Wire Sequence", "wire-sequence", "wire-sequence.png"),
        new Module("Maze", "maze", "maze.png"),
        new Module("Password", "password", "password.png"),
      ] as Module[],
    };
  },
  getters: {
    menuItems(state): MenuItem {
      const items: MenuItem[] = [];
      state.modules.forEach((module) =>
        items.push({
          label: module.title,
          img: module.img,
          route: module.route,
        }),
      );
      return items;
    },
  },
});
