import { defineStore } from "pinia";
import type { MenuItem } from "primevue/menuitem";

export const base = import.meta.env.BASE_URL;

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

export class Appendix {
  title: string;
  route: string;

  constructor(title: string, route: string) {
    this.title = title;
    this.route = route;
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
  <p class="italic" class="text-xs">
    Wires are the lifeblood of electronics! Wait, no, electricity is the lifeblood.<br>
    Wires are more like the arteries. The veins? No matter…
  </p>
  <br>
  <p class="text-xl">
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
        new Module(
          "Button",
          "button",
          "button.png",
          new ModuleHelp(
            "On the Subject of The Button",
            `
<div>
  <p class="italic" class="text-xs">
    You might think that a button telling you to press it is pretty straightforward.
    That’s the kind of thinking that gets people exploded.
  </p>
  <br>
  <p class="text-xl">
    See Appendix A for indicator identification reference.<br>
    See Appendix B for battery identification reference.
  </p>
  <br>
  <p class="text-xl">
    Follow these rules in the order they are listed. Perform the first action that applies.
  </p>
  <br>
  <span class="text-2xl font-bold decoration-1 underline">Releasing a Held Button</span>
  <br>
  <p class="text-xl">
    If you start holding the button down, a colored strip will light up on the right side of the module. Based on its color, you must release the button at a specific point in time.
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Keypads",
          "keypads",
          "keypads.png",
          new ModuleHelp(
            "On the Subject of Keypads",
            `
<div>
  <p class="italic" class="text-xs">
    I'm not sure what these symbols are, but I suspect they have something to do with occult.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-disc">
      <li>Only one column below has all four of the symbols from the keypad.</li>
      <li>Press the four buttons in the order their symbols appear from top to bottom within that column.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Simon Says",
          "simon-says",
          "simon-says.png",
          new ModuleHelp(
            "On the Subject of Simon Says",
            `
<div>
  <p class="italic" class="text-xs">
    This is like one of those toys you played with as a kid where you have to match the pattern that appears, except this one is a knockoff that was probably purchased at a dollar store.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>One of the four colored buttons will flash.</li>
      <li>Using the correct table below, press the button with the corresponding color.</li>
      <li>The original button will flash, followed by another. Repeat this sequence in order using the color mapping.</li>
      <li>The sequence will lengthen by one each time you correctly enter a sequence until the module is disarmed.</li>
    </ul>
  </p>
  <br>
  <img src="${base}assets/simon-says-colors.png" alt="simon-says-colors-mapping">
</div>
`,
          ),
        ),
        new Module(
          "Who's on First",
          "whos-on-first",
          "whos-on-first.png",
          new ModuleHelp(
            "On the Subject of Who’s on First",
            `
<div>
  <p class="italic" class="text-xs">
    This contraption is like something out of a sketch comedy routine, which might be funny if it wasn't connected to a bomb. I’ll keep this brief, as words only complicate matters.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Read the display and use step 1 to determine which button label to read.</li>
      <li>Using this button label, use step 2 determine which button to push.</li>
      <li>Repeat until the module has been disarmed.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Memory",
          "memory",
          "memory.png",
          new ModuleHelp(
            "On the Subject of Memory",
            `
<div>
  <p class="italic" class="text-xs">
    Memory is a fragile thing but so is everything else when a bomb goes off, so pay attention!
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-disc">
      <li>Press the correct button to progress the module to the next stage. Complete all stages to disarm the module.</li>
      <li>Pressing an incorrect button will reset the module back to stage 1.</li>
      <li>Button positions are ordered from left to right.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Morse Code",
          "morse-code",
          "morse.png",
          new ModuleHelp(
            "On the Subject of Morse Code",
            `
<div>
  <p class="italic" class="text-xs">
    An antiquated form of naval communication? What next? At least it's genuine Morse Code, so pay attention and you might just learn something
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Interpret the signal from the flashing light using the Morse Code chart to spell one of the words in the table.</li>
      <li>The signal will loop, with a long gap between repetitions.</li>
      <li>Once the word is identified, set the corresponding frequency and press the transmit (TX) button.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Complicated Wires",
          "complicated-wires",
          "complicated-wires.png",
          new ModuleHelp(
            "On the Subject of Complicated Wires",
            `
<div>
  <p class="italic" class="text-xs">
    These wires aren't like the others. Some have stripes! That makes them completely different. The good news is that we've found a concise set of instructions on what to do about it! Maybe too concise...
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Look at each wire: there is an LED above the wire and a space for a "★" symbol below the wire.</li>
      <li>For each wire/LED/symbol combination, use the Venn diagram below to decide whether or not to cut the wire.</li>
      <li>Each wire may be striped with multiple colors.</li>
    </ul>
    <br>
    See Appendix B for battery identification reference.<br>
    See Appendix C for port identification reference.
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Wire Sequence",
          "wire-sequence",
          "wire-sequence.png",
          new ModuleHelp(
            "On the Subject of Wire Sequences",
            `
<div>
  <p class="italic" class="text-xs">
    It's hard to say how this mechanism works. The engineering is pretty impressive, but there must have been an easier way to manage nine wires.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Within this module there are several panels with wires on them, but only one panel is visible at a time. Switch to the next panel by using the down button and the previous panel by using the up button.</li>
      <li>Do not switch to the next panel until you are sure that you have cut all necessary wires on the current panel.</li>
      <li>Cut the wires as directed by the following table. Wire occurrences are cumulative over all panels within the module.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Maze",
          "maze",
          "maze.png",
          new ModuleHelp(
            "On the Subject of Mazes",
            `
<div>
  <p class="italic" class="text-xs">
    This seems to be some kind of maze, probably stolen off of a restaurant placemat.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Find the maze with matching circular markings.</li>
      <li>The defuser must navigate the white light to the red triangle using the arrow buttons.</li>
      <li><span class="font-bold">Warning:</span> Do not cross the lines shown in the maze. These lines are invisible on the bomb.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Passwords",
          "passwords",
          "passwords.png",
          new ModuleHelp(
            "On the Subject of Passwords",
            `
<div>
  <p class="italic" class="text-xs">
    Fortunately this password doesn't seem to meet standard government security requirements: 22 characters, mixed case, numbers in random order without any palindromes above length 3.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>The buttons above and below each letter will cycle through the possibilities for that position.</li>
      <li>Only one combination of the available letters will match a password below.</li>
      <li>Press the submit button once the correct word has been set.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Venting Gas",
          "venting-gas",
          "venting-gas.png",
          new ModuleHelp(
            "On the Subject of Venting Gas",
            `
<div>
  <p class="italic" class="text-xs">
    Computer hacking is hard work! Well, it usually is. This job could probably be performed by a simple drinking bird pressing the same key over and over again.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Respond to the computer prompts by pressing "Y" for "Yes" or "N" for "No".</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Capacitor Discharge",
          "capacitor-discharge",
          "capacitor-discharge.png",
          new ModuleHelp(
            "On the Subject of Capacitor Discharge",
            `
<div>
  <p class="italic" class="text-xs">
    I'm going to guess that this is just meant to occupy your attention, because otherwise this is some shoddy electronics work.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>Discharge the capacitor before it overloads by holding down the lever.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
        new Module(
          "Knobs",
          "knobs",
          "knobs.png",
          new ModuleHelp(
            "On the Subject of Knobs",
            `
<div>
  <p class="italic" class="text-xs">
    Needlessly complicated and endlessly needy. Imagine if such expertise were used to make something other than diabolical puzzles.
  </p>
  <br>
  <p class="text-xl">
    <ul class="list-decimal">
      <li>The knob can be turned to one of four different positions.</li>
      <li>The knob must be in the correct position when this module's timer hits zero.</li>
      <li>The correct position can be determined by the on/off configuration of the twelve LEDs.</li>
      <li>Knob positions are relative to the "UP" label, which may have rotated.</li>
    </ul>
  </p>
</div>
`,
          ),
        ),
      ] as Module[],
      appendices: [
        new Appendix(
          "Appendix A: Indicator Identification Reference",
          "appendix-indicator-identification-reference",
        ),
        new Appendix(
          "Appendix B: Battery Identification Reference",
          "appendix-battery-identification-reference",
        ),
        new Appendix(
          "Appendix C: Port Identification Reference",
          "appendix-port-identification-reference",
        ),
      ] as Appendix[],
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
    appendixMenuItems(state): MenuItem {
      const items: MenuItem[] = [];
      state.appendices.forEach((appendix) =>
        items.push({
          label: appendix.title,
          route: appendix.route,
        }),
      );
      return items;
    },
  },
});
