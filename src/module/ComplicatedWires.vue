<template>
  <Module
    title="Complicated Wires"
    route="/complicated-wires"
    :startingQuestion="startingQuestion"
  ></Module>
</template>

<script setup lang="ts">
import Question from "@/model";
import Module from "@/page/Module.vue";

let next = false;

const cut = "Cut";
const dont = "Don't cut";
const serial = "Cut IF last digit of serial is EVEN";
const parallel = "Cut IF bomb has PARALLEL PORT";
const batteries = "Cut IF bomb has >= 2 batteries";

const led = "Is its led on?";
const star = "Does the wire have a star?";

const startingQuestion = new Question("Is the " + (next ? "next " : "") + "wire red?", {
  Yes: new Question("Is it also blue?", {
    Yes: new Question(led, {
      Yes: new Question(star, {
        Yes: dont,
        No: serial,
      }),

      No: new Question(star, {
        Yes: parallel,
        No: serial,
      }),
    }),

    No: new Question(led, {
      Yes: batteries,

      No: new Question(star, {
        Yes: cut,
        No: serial,
      }),
    }),
  }),

  No: new Question("Is it blue?", {
    Yes: new Question(led, {
      Yes: parallel,

      No: new Question(star, {
        Yes: dont,
        No: serial,
      }),
    }),

    No: new Question(led, {
      Yes: new Question(star, {
        Yes: batteries,
        No: dont,
      }),

      No: cut,
    }),
  }),

  "There are no more wires": "Congrats!",
});
</script>
