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
          <span class="text-xl">{{ currentQuestion }}</span>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <InputText placeholder="abcde" v-model="input" />
            <Button @click="nextQuestion" severity="warn">Submit</Button>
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
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { InputText, Button } from "primevue";

const title = ref("Passwords");
const router = useRouter();
const moduleAnswer = ref("");

const columnIndex = ref(0);
const currentQuestion = computed(
  () => "Enter all characters at position " + (columnIndex.value + 1) + " of the module:",
);
const input = ref("");

let passwords = [
  "about",
  "after",
  "again",
  "below",
  "could",
  "every",
  "first",
  "found",
  "great",
  "house",
  "large",
  "learn",
  "never",
  "other",
  "place",
  "plant",
  "point",
  "right",
  "small",
  "sound",
  "spell",
  "still",
  "study",
  "their",
  "there",
  "these",
  "thing",
  "think",
  "three",
  "water",
  "where",
  "which",
  "world",
  "would",
  "write",
];

function nextQuestion() {
  let chars = parseChars(input.value);
  input.value = "";
  passwords = passwords.filter((pass) => chars.includes(pass.charAt(columnIndex.value)));
  if (passwords.length === 1) {
    moduleAnswer.value = 'The answer is "' + passwords.at(0) + '"';
  } else if (passwords.length === 0) {
    moduleAnswer.value = "There are no password like that, you entered something wrong";
  }
  columnIndex.value += 1;
}

function parseChars(input: string) {
  const parsed = input.toLowerCase().replaceAll(" ", "");
  const charsForPosition = [];
  for (let index = 0; index < parsed.length; index++) {
    const element = parsed[index];
    if (element === undefined) {
      continue;
    }

    if (element >= "a" && element <= "z") {
      charsForPosition.push(element);
    }
  }
  return charsForPosition;
}
</script>
