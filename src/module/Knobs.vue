<template>
  <ModuleBase title="Knobs">
    <span class="text-xl">The knob can be turned to one of four different positions.</span>
    <span class="text-xl"
      >The knob must be in the correct position when this module's timer hits zero.</span
    >
    <span class="text-xl"
      >The correct position can be determined by the on/off configuration of the twelve LEDs.</span
    >
    <span class="text-xl"
      >Knob positions are relative to the "UP" label, which may have rotated.</span
    >
    <table class="table-auto border">
      <thead class="border">
        <tr>
          <th v-for="header in headers" class="border p-2">{{ header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="i in 2">
          <td v-for="j in 4" class="border p-2">
            <table class="table-fixed border">
              <tbody>
                <tr v-for="k in 2">
                  <td v-for="l in 6" class="border">
                    <span v-if="isLedOn(i - 1, j - 1, k - 1, l - 1)" class="text-2xl p-1">X</span>
                    <span v-else class="text-2xl p-1">&nbsp;</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </ModuleBase>
</template>

<script setup lang="ts">
import ModuleBase from "@/page/ModuleBase.vue";

const headers = ["Up", "Down", "Left", "Right"];
// Array of led positions.
// From top to bottom, from left to right:
// Up Down Left Right Up Down Left Right
const positions = [
  [
    [0, 0, 1, 0, 1, 1],
    [1, 1, 1, 1, 0, 1],
  ],
  [
    [0, 1, 1, 0, 0, 1],
    [1, 1, 1, 1, 0, 1],
  ],
  [
    [0, 0, 0, 0, 1, 0],
    [1, 0, 0, 1, 1, 1],
  ],
  [
    [1, 0, 1, 1, 1, 1],
    [1, 1, 1, 0, 1, 0],
  ],
  [
    [1, 0, 1, 0, 1, 0],
    [0, 1, 1, 0, 1, 1],
  ],
  [
    [1, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 1],
  ],
  [
    [0, 0, 0, 0, 1, 0],
    [0, 0, 0, 1, 1, 0],
  ],
  [
    [1, 0, 1, 1, 0, 0],
    [1, 1, 1, 0, 1, 0],
  ],
];

function isLedOn(i: number, j: number, k: number, l: number): boolean {
  let row = positions[i * 4 + j];
  if (row === undefined) {
    return false;
  }

  let matrixRow = row[k];
  if (matrixRow === undefined) {
    return false;
  }

  let element = matrixRow[l];
  if (element === undefined) {
    return false;
  }

  return element === 1;
}
</script>
