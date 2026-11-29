<template>
  <ModuleBase :title="title">
    <div v-if="moduleAnswer === ''">
      <div>
        <span class="text-xl">{{ accumulatedInput }}</span
        ><br />
        <span class="text-xl font-bold">{{ accumulatedAnswer }}</span>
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
  </ModuleBase>
</template>

<script setup lang="ts">
import Question from "@/model";
import { Card } from "primevue";
import { ref } from "vue";

const title = ref("Simon Says");

const red = "Red";
const blue = "Blue";
const green = "Green";
const yellow = "Yellow";
const finish = "Finish";
const whatIsTheNextColor = "What is the next color of the flash?";
const howManyStrikes = "How many strikes are there?";

const startingQuestion = new Question("Does the serial number contain a vowel?", {
  Yes: new Question(howManyStrikes, {
    "No Strikes": new Question(whatIsTheNextColor, {
      red: blue,
      blue: red,
      green: yellow,
      yellow: green,
      finish: finish,
    }),
    "1 Strike": new Question(whatIsTheNextColor, {
      red: yellow,
      blue: green,
      green: blue,
      yellow: red,
      finish: finish,
    }),
    "2 Strikes": new Question(whatIsTheNextColor, {
      red: green,
      blue: red,
      green: yellow,
      yellow: blue,
      finish: finish,
    }),
  }),
  No: new Question(howManyStrikes, {
    "No Strikes": new Question(whatIsTheNextColor, {
      red: blue,
      blue: yellow,
      green: green,
      yellow: red,
      finish: finish,
    }),
    "1 Strike": new Question(whatIsTheNextColor, {
      red: red,
      blue: blue,
      green: yellow,
      yellow: green,
      finish: finish,
    }),
    "2 Strikes": new Question(whatIsTheNextColor, {
      red: yellow,
      blue: green,
      green: blue,
      yellow: red,
      finish: finish,
    }),
  }),
});

const currentQuestion = ref(startingQuestion);

const accumulatedInput = ref("Current input sequence:");
const accumulatedAnswer = ref("Current answer sequence:");
const moduleAnswer = ref("");

function nextQuestion(key: string) {
  const answer = currentQuestion.value.answers[key];

  if (typeof answer === "string") {
    if (key === finish) {
      moduleAnswer.value = accumulatedAnswer.value;
      return;
    }

    accumulatedInput.value += " " + key;
    accumulatedAnswer.value += " " + answer;
    return;
  }

  if (answer instanceof Question) {
    // Go to next question
    currentQuestion.value = answer;
  }
}
</script>
