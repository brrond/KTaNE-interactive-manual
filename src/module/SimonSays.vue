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
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Question from "@/model";
import { Card } from "primevue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const title = ref("Simon Says");

const red = "Red";
const blue = "Blue";
const green = "Green";
const yellow = "Yellow";
const finish = "Finish";
const whatIsTheNextColor = "What is the next color of the flash?";
const howManyStrikes = "How many strikes are there?";

const vowelNoStrikesAnswers: { [key: string]: string | Question } = {};
vowelNoStrikesAnswers[red] = blue;
vowelNoStrikesAnswers[blue] = red;
vowelNoStrikesAnswers[green] = yellow;
vowelNoStrikesAnswers[yellow] = green;
vowelNoStrikesAnswers[finish] = finish;

const vowelOneStrikeAnswers: { [key: string]: string | Question } = {};
vowelOneStrikeAnswers[red] = yellow;
vowelOneStrikeAnswers[blue] = green;
vowelOneStrikeAnswers[green] = blue;
vowelOneStrikeAnswers[yellow] = red;
vowelOneStrikeAnswers[finish] = finish;

const vowelTwoStrikesAnswers: { [key: string]: string | Question } = {};
vowelTwoStrikesAnswers[red] = green;
vowelTwoStrikesAnswers[blue] = red;
vowelTwoStrikesAnswers[green] = yellow;
vowelTwoStrikesAnswers[yellow] = blue;
vowelTwoStrikesAnswers[finish] = finish;

const noVowelNoStrikesAnswers: { [key: string]: string | Question } = {};
noVowelNoStrikesAnswers[red] = blue;
noVowelNoStrikesAnswers[blue] = yellow;
noVowelNoStrikesAnswers[green] = green;
noVowelNoStrikesAnswers[yellow] = red;
noVowelNoStrikesAnswers[finish] = finish;

const noVowelOneStrikeAnswers: { [key: string]: string | Question } = {};
noVowelOneStrikeAnswers[red] = red;
noVowelOneStrikeAnswers[blue] = blue;
noVowelOneStrikeAnswers[green] = yellow;
noVowelOneStrikeAnswers[yellow] = green;
noVowelOneStrikeAnswers[finish] = finish;

const noVowelTwoStrikesAnswers: { [key: string]: string | Question } = {};
noVowelTwoStrikesAnswers[red] = yellow;
noVowelTwoStrikesAnswers[blue] = green;
noVowelTwoStrikesAnswers[green] = blue;
noVowelTwoStrikesAnswers[yellow] = red;
noVowelTwoStrikesAnswers[finish] = finish;

const stratingQuestion = new Question("Does the serial number contain a vowel?", {
  Yes: new Question(howManyStrikes, {
    "No Strikes": new Question(whatIsTheNextColor, vowelNoStrikesAnswers),
    "1 Strike": new Question(whatIsTheNextColor, vowelOneStrikeAnswers),
    "2 Strikes": new Question(whatIsTheNextColor, vowelTwoStrikesAnswers),
  }),
  No: new Question(howManyStrikes, {
    "No Strikes": new Question(whatIsTheNextColor, noVowelNoStrikesAnswers),
    "1 Strike": new Question(whatIsTheNextColor, noVowelOneStrikeAnswers),
    "2 Strikes": new Question(whatIsTheNextColor, noVowelTwoStrikesAnswers),
  }),
});

const router = useRouter();

const currentQuestion = ref(stratingQuestion);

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
