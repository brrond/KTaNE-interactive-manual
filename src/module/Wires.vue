<template>
  <Module title="Wires" route="/wires" :stratingQuestion="stratingQuestion"></Module>
</template>

<script setup lang="ts">
import Question from "@/model";
import Module from "@/page/Module.vue";

const stratingQuestion = new Question("How many wires are there?", {
  3: new Question("Are there red wires?", {
    Yes: new Question("Is the last wire white?", {
      Yes: "Cut the last wire.",
      No: new Question("Is there more than one blue wire?", {
        "Yes (> 1)": "Cut the last blue wire.",
        "No (≤ 1)": "Cut the last wire.",
      }),
    }),
    No: "Cut the second wire.",
  }),
  4: new Question(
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
  5: new Question("Is the last wire black AND is the last digit of the serial number odd?", {
    Yes: "Cut the fourth wire.",
    No: new Question("Is there exactly one red wire AND is there more than one yellow wire?", {
      Yes: "Cut the first wire.",
      No: new Question("Are there black wires?", {
        Yes: "Cut the first wire.",
        No: "Cut the second wire.",
      }),
    }),
  }),
  6: new Question("Are there no yellow wires AND is the last digit of the serial number is odd?", {
    Yes: "Cut the third wire.",
    No: new Question("Is there exactly one yellow wire AND is there more than one white wire?", {
      Yes: "Cut the fourth wire.",
      No: new Question("Are there red wires?", {
        Yes: "Cut the fourth wire.",
        No: "Cut the last wire.",
      }),
    }),
  }),
});
</script>
