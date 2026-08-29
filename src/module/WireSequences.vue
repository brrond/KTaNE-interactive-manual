<template>
  <div class="bg-surface-0 dark:bg-surface-950 px-6 md:px-12 lg:px-20 py-20 text-center">
    <div class="flex flex-col gap-6">
      <div class="flex flex-col items-center gap-4">
        <div class="font-bold text-3xl leading-tight">
          <span class="text-surface-900 dark:text-surface-0">On the Subject of {{ title }}</span>
        </div>
        <div v-if="moduleAnswer === ''">
          <div>
            <span class="text-xl font-bold">{{ answer }}</span>
          </div>
          <span class="text-xl">{{ currentQuestion.question }}</span>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <Card
              class="hover-element"
              v-for="(_, key) in currentQuestion.answers"
              :key="key"
              @click="nextQuestion(key)"
            >
              <template #title>{{ key }}</template>
            </Card>
          </div>
        </div>
        <div v-else>
          <span class="text-xl">{{ moduleAnswer }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Question from "@/model";
import { Card } from "primevue";
import { ref } from "vue";

// Consts
const title = ref("Wire Sequences");

const red = "Red";
const blue = "Blue";
const black = "Black";
const colors = [red, blue, black];

const portA = "A";
const portB = "B";
const portC = "C";
const ports = [portA, portB, portC];

const finish = "Finish";

// Define questions
const colorQuestion = new Question("What is the color of the next wire?", {});
const portQuestion = new Question("To which port is this cable connected?", {});
colors.forEach((color) => (colorQuestion.answers[color] = portQuestion));
colorQuestion.answers[finish] = finish;

ports.forEach((port) => (portQuestion.answers[port] = colorQuestion));

const currentQuestion = ref(colorQuestion);

// Answers
const answer = ref("Current answer sequence:");
const moduleAnswer = ref("");

// Module answers from manual
const occurrences: { [key: string]: { [key: number]: string[] } } = {
  Red: {
    1: [portC],
    2: [portB],
    3: [portA],
    4: [portA, portC],
    5: [portB],
    6: [portA, portC],
    7: [portA, portB, portC],
    8: [portA, portB],
    9: [portB],
  },
  Blue: {
    1: [portB],
    2: [portA, portC],
    3: [portB],
    4: [portA],
    5: [portB],
    6: [portB, portC],
    7: [portC],
    8: [portA, portC],
    9: [portA],
  },
  Black: {
    1: [portA, portB, portC],
    2: [portA, portC],
    3: [portB],
    4: [portA, portC],
    5: [portB],
    6: [portB, portC],
    7: [portA, portB],
    8: [portC],
    9: [portC],
  },
};

const index: { [key: string]: number } = {
  Red: 0,
  Blue: 0,
  Black: 0,
};

function shouldCut(color: string, port: string): boolean {
  if (index[color] === undefined || occurrences[color] === undefined) {
    return false;
  }

  index[color]++;

  if (occurrences[color][index[color]] === undefined) {
    return false;
  }

  for (const element of occurrences[color][index[color]]) {
    if (element === port) {
      return true;
    }
  }

  return false;
}

let reportResult = false;
let colorKey = "";

// nextQuestion function
function nextQuestion(key: string) {
  const userInput = currentQuestion.value.answers[key];

  if (typeof userInput === "string" && key === finish) {
    moduleAnswer.value = "Done";
    return;
  }

  if (userInput instanceof Question) {
    currentQuestion.value = userInput;

    if (!reportResult) {
      colorKey = key;
    } else {
      answer.value = "Current answer sequence: " + (shouldCut(colorKey, key) ? "cut" : "don't");
    }
    reportResult = !reportResult;
  }
}
</script>
