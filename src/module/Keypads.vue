<template>
  <ModuleBase :title="title">
    <div class="grid grid-cols-6 gap-12">
      <div v-for="columnIndex in columns.length">
        <Card
          v-for="char in columns.at(columnIndex - 1)"
          :class="{ 'hover-element': isActive(columnIndex - 1, char) }"
          @click="inputChar(char)"
        >
          <template #title>
            <span
              class="text-4xl"
              :class="{
                'text-black': isActive(columnIndex - 1, char),
                'text-gray-100': !isActive(columnIndex - 1, char),
              }"
              >{{ char }}</span
            >
          </template>
        </Card>
      </div>
    </div>
  </ModuleBase>
</template>

<script setup lang="ts">
import ModuleBase from "@/page/ModuleBase.vue";
import { Card } from "primevue";
import { ref, type Ref } from "vue";

const title = "Keypdas";
const columns = [
  ["Ϙ", "Ѧ", "ƛ", "ϟ", "Ѭ", "ϗ", "Ͽ"],
  ["Ӭ", "Ϙ", "Ͽ", "Ҩ", "☆", "ϗ", "¿"],
  ["©", "Ѽ", "Ҩ", "Җ", "Ԇ", "ƛ", "☆"],
  ["б", "¶", "Ѣ", "Ѭ", "Җ", "¿", "ټ"],
  ["Ψ", "ټ", "Ѣ", "Ͼ", "¶", "Ѯ", "★"],
  ["б", "Ӭ", "҂", "æ", "Ψ", "Ҋ", "Ω"],
];

// The states of symbols and columns.
let activeSymbols: Ref<{ [key: string]: boolean }> = ref({});
let activeColumns: Ref<boolean[]> = ref([]);

for (let i = 0; i < columns.length; i++) {
  // all columns are active at the beginning.
  activeColumns.value.push(true);

  for (let j = 0; j < columns.at(i)!.length; j++) {
    // all symbols are active at the beginning.
    activeSymbols.value[columns.at(i)!.at(j)!] = true;
  }
}

const inputChars: Ref<string[]> = ref([]);

function isActive(columnIndex: number, char: string): boolean {
  return activeColumns.value[columnIndex]! && activeSymbols.value[char]!;
}

function inputChar(char: string) {
  inputChars.value.push(char);

  for (let i = 0; i < columns.length; i++) {
    let columnHasChar = false;
    for (let j = 0; j < columns.at(i)!.length; j++) {
      if (columns.at(i)!.at(j)! === char) {
        columnHasChar = true;
        break;
      }
    }

    activeColumns.value[i] = columnHasChar;
  }
}
</script>
