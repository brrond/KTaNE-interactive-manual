import { defineStore } from "pinia";
import type { MenuItem } from "primevue/menuitem";

export class ModuleHelp {
  title: string;
  body: string;

  constructor(title: string, body: string) {
    this.title = title;
    this.body = body;
  }
}

export class Module {
  title: string;
  route: string;
  img: string;
  help: ModuleHelp;

  constructor(title: string, route: string, img: string, help: ModuleHelp) {
    this.title = title;
    this.route = route;
    this.img = img;
    this.help = help;
  }
}

export const useModulesStore = defineStore("modules", {
  state: () => {
    return {
      modules: [
        new Module(
          "Wires",
          "wires",
          "wires.png",
          new ModuleHelp(
            "On the Subject of Wires",
            `
<div>
  <span class="text-4xl font-bold underline decoration-2"></span>
  <p class="italic" class="text-xs">
    Wires are the lifeblood of electronics! Wait, no, electricity is the lifeblood.<br>
    Wires are more like the arteries. The veins? No matter…
  </p>
  <br>
  <p class="text-4xl font-bold">
    <ul class="list-disc">
      <li>A wire module can have 3-6 wires on it.</li>
      <li>Only the one correct wire needs to be cut to disarm the module.</li>
      <li>Wire ordering begins with the first on the top.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module("Button", "button", "button.png", new ModuleHelp("", "")),
        new Module("Keypad", "keypad", "keypad.png", new ModuleHelp("", "")),
        new Module("Simon Says", "simon-says", "simon-says.png", new ModuleHelp("", "")),
        new Module("Who's on First", "whos-on-first", "whos-on-first.png", new ModuleHelp("", "")),
        new Module("Memory", "memory", "memory.png", new ModuleHelp("", "")),
        new Module("Morse Code", "morse-code", "morse.png", new ModuleHelp("", "")),
        new Module(
          "Complicated Wires",
          "complicated-wires",
          "complicated-wires.png",
          new ModuleHelp("", ""),
        ),
        new Module("Wire Sequence", "wire-sequence", "wire-sequence.png", new ModuleHelp("", "")),
        new Module("Maze", "maze", "maze.png", new ModuleHelp("", "")),
        new Module("Password", "password", "password.png", new ModuleHelp("", "")),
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
