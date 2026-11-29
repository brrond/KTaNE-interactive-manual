<template>
  <ModuleBase :title="props.title">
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
  </ModuleBase>
</template>

<script setup lang="ts">
import Question from "@/model";
import { Card } from "primevue";
import { ref } from "vue";
import ModuleBase from "./ModuleBase.vue";

const props = defineProps<{
  title: string;
  startingQuestion: Question;
}>();

const currentQuestion = ref(props.startingQuestion);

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
