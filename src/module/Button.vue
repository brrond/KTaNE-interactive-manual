<template>
  <Module title="Button" route="/button" :stratingQuestion="stratingQuestion"></Module>
</template>

<script setup lang="ts">
import Question from "@/model";
import Module from "@/page/Module.vue";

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
</script>
