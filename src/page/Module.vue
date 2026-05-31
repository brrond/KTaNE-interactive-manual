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

const props = defineProps<{
  title: string;
  stratingQuestion: Question;
}>();

const router = useRouter();

console.log(props.stratingQuestion);
const currentQuestion = ref(props.stratingQuestion);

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
