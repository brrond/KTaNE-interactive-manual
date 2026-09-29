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
        <div v-if="state !== 'done'">
          <div v-if="state === 'step-1'">
            <div v-if="answer.length !== 0">
              <span class="text-xl"
                >The answer for the stage is (left to right, top to bottom):</span
              >
              <div class="grid grid-cols-4 gap-4">
                <Card v-for="word in answer" :key="word">
                  <template #title>{{ word }}</template>
                </Card>
              </div>
              <br />
            </div>
            <span class="text-xl">Enter the word shown on display:</span>

            <form @submit="goToStep2">
              <div class="grid grid-cols-2 gap-4">
                <InputText placeholder="display" v-model="input" />
                <Button type="submit" severity="warn">Submit</Button>
              </div>
            </form>
            <br />
            <Button v-if="answer.length !== 0" @click="state = 'done'" severity="warn">Done</Button>
          </div>
          <div v-else>
            <span class="text-xl">Enter the word shown on this position:</span>
            <div class="pl-36">
              <div class="grid grid-cols-[80px_80px] gap-4">
                <div
                  v-for="i in 6"
                  class="border-2 h-20 w-20"
                  :class="position2read === i ? 'bg-black' : 'bg-white'"
                ></div>
              </div>
            </div>
            <br />
            <form @submit="goToStep1">
              <div class="grid grid-cols-2 gap-4">
                <InputText placeholder="display" v-model="input" />
                <Button type="submit" severity="warn">Submit</Button>
              </div>
            </form>
          </div>
        </div>
        <div v-else>
          <span class="text-xl">Congratulations!</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from "vue";
import { useRouter } from "vue-router";
import { InputText, Button, Card } from "primevue";

/*
There can be 6 positions like this:
1 2
3 4
5 6
*/

const state: Ref<"step-1" | "step-2" | "done"> = ref("step-1");

const words2position: { [index: string]: number } = {
  yes: 3,
  first: 2,
  display: 6,
  okay: 2,
  says: 6,
  nothing: 3,
  "": 5,
  blank: 4,
  no: 6,
  led: 3,
  lead: 6,
  read: 4,
  red: 4,
  reed: 5,
  leed: 5,
  "hold on": 6,
  you: 4,
  "you are": 6,
  your: 4,
  "you're": 4,
  ur: 1,
  there: 6,
  "they're": 5,
  their: 4,
  "they are": 3,
  see: 6,
  c: 2,
  cee: 6,
};

function getPositionFromInput(str: string): number {
  let pos = words2position[str.trim().toLowerCase()];
  if (pos === undefined) {
    return 1;
  }
  return pos;
}

const answers: { [index: string]: string[] } = {
  READY: [
    "YES",
    "OKAY",
    "WHAT",
    "MIDDLE",
    "LEFT",
    "PRESS",
    "RIGHT",
    "BLANK",
    "READY",
    "NO",
    "FIRST",
    "UHHH",
    "NOTHING",
    "WAIT",
  ],
  FIRST: [
    "LEFT",
    "OKAY",
    "YES",
    "MIDDLE",
    "NO",
    "RIGHT",
    "NOTHING",
    "UHHH",
    "WAIT",
    "READY",
    "BLANK",
    "WHAT",
    "PRESS",
    "FIRST",
  ],
  NO: [
    "BLANK",
    "UHHH",
    "WAIT",
    "FIRST",
    "WHAT",
    "READY",
    "RIGHT",
    "YES",
    "NOTHING",
    "LEFT",
    "PRESS",
    "OKAY",
    "NO",
    "MIDDLE",
  ],
  BLANK: [
    "WAIT",
    "RIGHT",
    "OKAY",
    "MIDDLE",
    "BLANK",
    "PRESS",
    "READY",
    "NOTHING",
    "NO",
    "WHAT",
    "LEFT",
    "UHHH",
    "YES",
    "FIRST",
  ],
  NOTHING: [
    "UHHH",
    "RIGHT",
    "OKAY",
    "MIDDLE",
    "YES",
    "BLANK",
    "NO",
    "PRESS",
    "LEFT",
    "WHAT",
    "WAIT",
    "FIRST",
    "NOTHING",
    "READY",
  ],
  YES: [
    "OKAY",
    "RIGHT",
    "UHHH",
    "MIDDLE",
    "FIRST",
    "WHAT",
    "PRESS",
    "READY",
    "NOTHING",
    "YES",
    "LEFT",
    "BLANK",
    "NO",
    "WAIT",
  ],
  WHAT: [
    "UHHH",
    "WHAT",
    "LEFT",
    "NOTHING",
    "READY",
    "BLANK",
    "MIDDLE",
    "NO",
    "OKAY",
    "FIRST",
    "WAIT",
    "YES",
    "PRESS",
    "RIGHT",
  ],
  UHHH: [
    "READY",
    "NOTHING",
    "LEFT",
    "WHAT",
    "OKAY",
    "YES",
    "RIGHT",
    "NO",
    "PRESS",
    "BLANK",
    "UHHH",
    "MIDDLE",
    "WAIT",
    "FIRST",
  ],
  LEFT: [
    "RIGHT",
    "LEFT",
    "FIRST",
    "NO",
    "MIDDLE",
    "YES",
    "BLANK",
    "WHAT",
    "UHHH",
    "WAIT",
    "PRESS",
    "READY",
    "OKAY",
    "NOTHING",
  ],
  RIGHT: [
    "YES",
    "NOTHING",
    "READY",
    "PRESS",
    "NO",
    "WAIT",
    "WHAT",
    "RIGHT",
    "MIDDLE",
    "LEFT",
    "UHHH",
    "BLANK",
    "OKAY",
    "FIRST",
  ],
  MIDDLE: [
    "BLANK",
    "READY",
    "OKAY",
    "WHAT",
    "NOTHING",
    "PRESS",
    "NO",
    "WAIT",
    "LEFT",
    "MIDDLE",
    "RIGHT",
    "FIRST",
    "UHHH",
    "YES",
  ],
  OKAY: [
    "MIDDLE",
    "NO",
    "FIRST",
    "YES",
    "UHHH",
    "NOTHING",
    "WAIT",
    "OKAY",
    "LEFT",
    "READY",
    "BLANK",
    "PRESS",
    "WHAT",
    "RIGHT",
  ],
  WAIT: [
    "UHHH",
    "NO",
    "BLANK",
    "OKAY",
    "YES",
    "LEFT",
    "FIRST",
    "PRESS",
    "WHAT",
    "WAIT",
    "NOTHING",
    "READY",
    "RIGHT",
    "MIDDLE",
  ],
  PRESS: [
    "RIGHT",
    "MIDDLE",
    "YES",
    "READY",
    "PRESS",
    "OKAY",
    "NOTHING",
    "UHHH",
    "BLANK",
    "LEFT",
    "FIRST",
    "WHAT",
    "NO",
    "WAIT",
  ],
  YOU: [
    "SURE",
    "YOU ARE",
    "YOUR",
    "YOU'RE",
    "NEXT",
    "UH HUH",
    "UR",
    "HOLD",
    "WHAT?",
    "YOU",
    "UH UH",
    "LIKE",
    "DONE",
    "U",
  ],
  "YOU ARE": [
    "YOUR",
    "NEXT",
    "LIKE",
    "UH HUH",
    "WHAT?",
    "DONE",
    "UH UH",
    "HOLD",
    "YOU",
    "U",
    "YOU'RE",
    "SURE",
    "UR",
    "YOU ARE",
  ],
  YOUR: [
    "UH UH",
    "YOU ARE",
    "UH HUH",
    "YOUR",
    "NEXT",
    "UR",
    "SURE",
    "U",
    "YOU'RE",
    "YOU",
    "WHAT?",
    "HOLD",
    "LIKE",
    "DONE",
  ],
  "YOU'RE": [
    "YOU",
    "YOU'RE",
    "UR",
    "NEXT",
    "UH UH",
    "YOU ARE",
    "U",
    "YOUR",
    "WHAT?",
    "UH HUH",
    "SURE",
    "DONE",
    "LIKE",
    "HOLD",
  ],
  UR: [
    "DONE",
    "U",
    "UR",
    "UH HUH",
    "WHAT?",
    "SURE",
    "YOUR",
    "HOLD",
    "YOU'RE",
    "LIKE",
    "NEXT",
    "UH UH",
    "YOU ARE",
    "YOU",
  ],
  U: [
    "UH HUH",
    "SURE",
    "NEXT",
    "WHAT?",
    "YOU'RE",
    "UR",
    "UH UH",
    "DONE",
    "U",
    "YOU",
    "LIKE",
    "HOLD",
    "YOU ARE",
    "YOUR",
  ],
  "UH HUH": [
    "UH HUH",
    "YOUR",
    "YOU ARE",
    "YOU",
    "DONE",
    "HOLD",
    "UH UH",
    "NEXT",
    "SURE",
    "LIKE",
    "YOU'RE",
    "UR",
    "U",
    "WHAT?",
  ],
  "UH UH": [
    "UR",
    "U",
    "YOU ARE",
    "YOU'RE",
    "NEXT",
    "UH UH",
    "DONE",
    "YOU",
    "UH HUH",
    "LIKE",
    "YOUR",
    "SURE",
    "HOLD",
    "WHAT?",
  ],
  "WHAT?": [
    "YOU",
    "HOLD",
    "YOU'RE",
    "YOUR",
    "U",
    "DONE",
    "UH UH",
    "LIKE",
    "YOU ARE",
    "UH HUH",
    "UR",
    "NEXT",
    "WHAT?",
    "SURE",
  ],
  DONE: [
    "SURE",
    "UH HUH",
    "NEXT",
    "WHAT?",
    "YOUR",
    "UR",
    "YOU'RE",
    "HOLD",
    "LIKE",
    "YOU",
    "U",
    "YOU ARE",
    "UH UH",
    "DONE",
  ],
  NEXT: [
    "WHAT?",
    "UH HUH",
    "UH UH",
    "YOUR",
    "HOLD",
    "SURE",
    "NEXT",
    "LIKE",
    "DONE",
    "YOU ARE",
    "UR",
    "YOU'RE",
    "U",
    "YOU",
  ],
  HOLD: [
    "YOU ARE",
    "U",
    "DONE",
    "UH UH",
    "YOU",
    "UR",
    "SURE",
    "WHAT?",
    "YOU'RE",
    "NEXT",
    "HOLD",
    "UH HUH",
    "YOUR",
    "LIKE",
  ],
  SURE: [
    "YOU ARE",
    "DONE",
    "LIKE",
    "YOU'RE",
    "YOU",
    "HOLD",
    "UH HUH",
    "UR",
    "SURE",
    "U",
    "WHAT?",
    "NEXT",
    "YOUR",
    "UH UH",
  ],
  LIKE: [
    "YOU'RE",
    "NEXT",
    "U",
    "UR",
    "HOLD",
    "DONE",
    "UH UH",
    "WHAT?",
    "UH HUH",
    "YOU",
    "LIKE",
    "SURE",
    "YOU ARE",
    "YOUR",
  ],
};

function getAnswerFromInput(str: string): string[] {
  let ans = answers[str.trim().toUpperCase()];
  if (ans === undefined) {
    return [];
  }
  return ans;
}

const title = "Who's on First";
const router = useRouter();
const input = ref("");
const position2read = ref(0);
const answer: Ref<string[]> = ref([]);

function goToStep2() {
  position2read.value = getPositionFromInput(input.value);
  input.value = "";
  state.value = "step-2";
}

function goToStep1() {
  answer.value = getAnswerFromInput(input.value);
  input.value = "";
  state.value = "step-1";
  console.log(input.value);
  console.log(answer);
}
</script>
