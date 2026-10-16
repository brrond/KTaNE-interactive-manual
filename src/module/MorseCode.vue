<template>
  <div class="bg-surface-0 dark:bg-surface-950 px-6 md:px-12 lg:px-20 py-20 text-center">
    <div class="flex flex-col gap-6">
      <div class="flex flex-col items-center gap-4">
        <div class="font-bold text-3xl leading-tight">
          <span class="text-surface-900 dark:text-surface-0">On the Subject of {{ title }}</span>
        </div>
        <a
          @click="
            router.push($route.path);
            router.go(0);
          "
          class="text-surface-900 dark:text-surface-0"
          >Go back to {{ title }}</a
        >
        <div class="grid grid-cols-3 gap-12">
          <table class="w-full text-sm text-left rtl:text-right text-body">
            <thead
              class="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default"
            >
              <tr>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Letter</th>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Code</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-neutral-primary border-b border-default" v-for="val in morseCodeTable1">
                <td class="px-6 py-4 text-2xl">{{ val[0] }}</td>
                <td class="px-6 py-4 text-3xl">{{ val[1].split("").join(" ") }}</td>
              </tr>
            </tbody>
          </table>
          <table class="w-full text-sm text-left rtl:text-right text-body">
            <thead
              class="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default"
            >
              <tr>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Letter</th>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Code</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-neutral-primary border-b border-default" v-for="val in morseCodeTable2">
                <td class="px-6 py-4 text-2xl">{{ val[0] }}</td>
                <td class="px-6 py-4 text-3xl">{{ val[1].split("").join(" ") }}</td>
              </tr>
            </tbody>
          </table>
          <table class="w-full text-sm text-left rtl:text-right text-body">
            <thead
              class="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default"
            >
              <tr>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Word</th>
                <th scope="col" class="px-6 py-3 font-medium text-lg">Respond</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-neutral-primary border-b border-default" v-for="(val, key) in answers">
                <td class="px-6 py-4 text-2xl">{{ key }}</td>
                <td class="px-6 py-4 text-3xl">{{ val }} Mhz</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import router from "@/router";

const title = "Morse Code";
const morseCode: Map<string, string> = new Map();
morseCode.set("A", ".-");
morseCode.set("B", "-...");
morseCode.set("C", "-.-.");
morseCode.set("D", "-..");
morseCode.set("E", ".");
morseCode.set("F", "..-.");
morseCode.set("G", "--.");
morseCode.set("H", "....");
morseCode.set("I", "..");
morseCode.set("J", ".---");
morseCode.set("K", "-.-");
morseCode.set("L", ".-..");
morseCode.set("M", "--");
morseCode.set("N", "-.");
morseCode.set("O", "---");
morseCode.set("P", ".--.");
morseCode.set("Q", "--.-");
morseCode.set("R", ".-.");
morseCode.set("S", "...");
morseCode.set("T", "-");
morseCode.set("U", "..-");
morseCode.set("V", "...-");
morseCode.set("W", ".--");
morseCode.set("X", "-..-");
morseCode.set("Y", "-.--");
morseCode.set("Z", "--..");

const morseCodeTable1: [string, string][] = [];
const morseCodeTable2: [string, string][] = [];
let i = 0;
morseCode.forEach((val, key) => {
  if (i < 13) {
    morseCodeTable1.push([key, val]);
  } else {
    morseCodeTable2.push([key, val]);
  }
  i++;
});

const answers: { [key: string]: number } = {
  shell: 3.505,
  halls: 3.515,
  slick: 3.522,
  trick: 3.532,
  boxes: 3.535,
  leaks: 3.542,
  strobe: 3.545,
  bistro: 3.552,
  flick: 3.555,
  bombs: 3.565,
  break: 3.572,
  brick: 3.575,
  steak: 3.582,
  sting: 3.592,
  vector: 3.595,
  beats: 3.6,
};
</script>
