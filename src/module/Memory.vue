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
        <div>
          <div v-if="message.length !== 0">
            <span class="text-xl">{{ message }}</span
            ><br />
            <InputText
              v-if="stage !== 6"
              placeholder="1234"
              :invalid="!isInputValid()"
              v-model="input"
            />
          </div>
          <div v-if="stage !== 6">
            <span class="text-xl">What number is shown on display?</span>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              <Card
                class="hover-element"
                v-for="key in displayNumbers"
                :key="key"
                @click="enter(key)"
              >
                <template #title>{{ key }}</template>
              </Card>
            </div>
          </div>
          <span v-else class="text-xl">Well done!</span><br />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import router from "@/router";
import { Card, InputText } from "primevue";
import { ref, type Ref } from "vue";

const title = "Memory";
const displayNumbers = [1, 2, 3, 4];
const pressTheButtonInThePositionN = "Press the button in the position ";
const pressTheButtonLabeledN = "Press the button labaled ";
const andInputTheLabelOnThisPosition = " and input the label on this position";
const andInputItsPosition = " and input its position";

const message = ref("");
const input = ref("");

// Each element of the following arrays corresponds to a different stage of the module.
const positions: Ref<number[]> = ref([]);
const labels: Ref<number[]> = ref([]);

let stage = 1;
let inputLabel = false;
let inputPosition = false;

function enter(key: number) {
  if (!isInputValid()) {
    return;
  }

  if (inputLabel) {
    inputLabel = false;
    labels.value.push(Number(input.value));
    input.value = "";
  } else if (inputPosition) {
    inputPosition = false;
    positions.value.push(Number(input.value));
    input.value = "";
  }

  if (stage === 1) {
    handleFirstStage(key);
  } else if (stage === 2) {
    handleSecondStage(key);
  } else if (stage === 3) {
    handleThirdStage(key);
  } else if (stage === 4) {
    handleFourthStage(key);
  } else if (stage === 5) {
    handleFifthStage(key);
  }

  stage++;
}

function handleFirstStage(key: number) {
  let position2press = 2;
  if (key === 3 || key === 4) {
    position2press = key;
  }
  handlePressInPosition(position2press);
}

function handleSecondStage(key: number) {
  if (key === 1) {
    handlePressWithLabel(4);
  } else if (key === 2 || key == 4) {
    handlePressInPosition(positions.value.at(0)!);
  } else if (key === 3) {
    handlePressInPosition(1);
  }
}

function handleThirdStage(key: number) {
  if (key === 1) {
    handlePressWithLabel(labels.value.at(1)!);
  } else if (key === 2) {
    handlePressWithLabel(labels.value.at(0)!);
  } else if (key === 3) {
    handlePressInPosition(3);
  } else if (key === 4) {
    handlePressWithLabel(4);
  }
}

function handleFourthStage(key: number) {
  if (key === 1) {
    handlePressWithLabel(labels.value.at(0)!);
  } else if (key === 2) {
    handlePressInPosition(1);
  } else if (key === 3 || key === 4) {
    handlePressInPosition(positions.value.at(1)!);
  }
}

function handleFifthStage(key: number) {
  if (key === 1) {
    handlePressWithLabel(labels.value.at(0)!, true);
  } else if (key === 2) {
    handlePressWithLabel(labels.value.at(1)!, true);
  } else if (key === 3) {
    handlePressWithLabel(labels.value.at(3)!, true);
  } else if (key === 4) {
    handlePressWithLabel(labels.value.at(2)!, true);
  }

  inputLabel = false;
  inputPosition = false;
}

function handlePressInPosition(position: number) {
  positions.value.push(position);
  message.value = pressTheButtonInThePositionN + position + andInputTheLabelOnThisPosition;
  inputLabel = true;
}

function handlePressWithLabel(label: number, last: boolean = false) {
  labels.value.push(label);
  if (last) {
    message.value = pressTheButtonLabeledN + label;
  } else {
    message.value = pressTheButtonLabeledN + label + andInputItsPosition;
  }
  inputPosition = true;
}

function isInputValid(): boolean {
  if (stage === 1) {
    return true;
  }

  let inp = input.value;
  if (inp.length !== 1) {
    return false;
  }

  let firstChar = inp.at(0);
  if (firstChar?.match("[1-4]")) {
    return true;
  }

  return false;
}
</script>
