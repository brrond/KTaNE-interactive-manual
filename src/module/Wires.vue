<template>
  <Module title="Wires" route="/wires">
    <div v-if="moduleAnswer === ''">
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
  </Module>
</template>

<script setup lang="ts">
import Module from "@/page/Module.vue";
import { Card } from "primevue";
import { ref } from "vue";

class Question {
  question: string;
  answers: { [key: string]: string | Question };

  constructor(question: string, answers: { [key: string]: string | Question }) {
    this.question = question;
    this.answers = answers;
  }
}

const stratingQuestion = new Question("How many wires are there?", {
  "3": new Question("Are there red wires?", {
    Yes: new Question("Is the last wire white?", {
      Yes: "Cut the last wire.",
      No: new Question("Is there more than one blue wire?", {
        "Yes (> 1)": "Cut the last blue wire.",
        "No (≤ 1)": "Cut the last wire.",
      }),
    }),
    No: "Cut the second wire.",
  }),
  "4": new Question(
    "Is there more than one red wire AND is the last digit of the serial number odd?",
    {
      Yes: "Cut the last wire.",
      No: new Question("Is the last wire yellow AND are there no red wires?", {
        Yes: "Cut the first wire.",
        No: new Question("Is there exactly one blue wire?", {
          Yes: "Cut the first wire.",
          No: new Question("Is there more than one yellow wire?", {
            Yes: "Cut the last wire.",
            No: "Cut the second wire.",
          }),
        }),
      }),
    },
  ),
  "5": new Question("Is the last wire black AND is the last digit of the serial number odd?", {
    Yes: "Cut the fourth wire.",
    No: new Question("Is there exactly one red wire AND is there more than one yellow wire?", {
      Yes: "Cut the first wire.",
      No: new Question("Are there black wires?", {
        Yes: "Cut the first wire.",
        No: "Cut the second wire.",
      }),
    }),
  }),
  "6": new Question(
    "Are there no yellow wires AND is the last digit of the serial number is odd?",
    {
      Yes: "Cut the third wire.",
      No: new Question("Is there exactly one yellow wire AND is there more than one white wire?", {
        Yes: "Cut the fourth wire.",
        No: new Question("Are there red wires?", {
          Yes: "Cut the fourth wire.",
          No: "Cut the last wire.",
        }),
      }),
    },
  ),
});

const currentQuestion = ref(stratingQuestion);

const moduleAnswer = ref("");

function nextQuestion(key: string) {
  const answer = currentQuestion.value.answers[key];

  if (typeof answer === "string") {
    // We have our answer
    moduleAnswer.value = answer;
    return;
  }

  if (answer instanceof Question) {
    // Go to next question
    currentQuestion.value = answer;
  }
}
</script>
