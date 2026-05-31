<template>
  <Module title="Button" route="/button">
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
    </div></Module
  >
</template>

<script setup lang="ts">
import Question from "@/model";
import Module from "@/page/Module.vue";
import { Card } from "primevue";
import { ref } from "vue";

const releasingAHeldButton = new Question("Hold the button and look for the color of the strip.", {
  Ok: new Question("What color does the strip have?", {
    Blue: "Release when the countdown timer has a 4 in any position.",
    White: "Release when the countdown timer has a 1 in any position.",
    Yellow: "Release when the countdown timer has a 5 in any position.",
    Other: "Release when the countdown timer has a 1 in any position.",
  }),
});

const pressAndImmediatelyRelease = "Press and immediately release the button.";

const stratingQuestion = new Question('Is the button blue and says "Abort"?', {
  Yes: releasingAHeldButton,
  No: new Question('Is there more than 1 battery on the bomb and the button says "Detonate"?', {
    Yes: pressAndImmediatelyRelease,
    No: new Question("Is the button white and is there a lit indicator with label CAR?", {
      Yes: releasingAHeldButton,
      No: new Question(
        "Is there more than 2 batteries and there is a lit indicator with label FRK?",
        {
          Yes: pressAndImmediatelyRelease,
          No: new Question("Is the button yellow?", {
            Yes: releasingAHeldButton,
            No: new Question('Is the button red and says "Hold"?', {
              Yes: pressAndImmediatelyRelease,
              No: releasingAHeldButton,
            }),
          }),
        },
      ),
    }),
  }),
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
