<template>
  <ModuleBase :title="title">
    <div class="grid grid-cols-3 gap-24">
      <div
        class="inline-grid border-4 border-amber-400 grid-cols-[repeat(5,2rem_0.3rem)_2rem] grid-rows-[repeat(5,2rem_0.30rem)_2rem]"
        v-for="(maze, mazeIndex) in mazes"
      >
        <template v-for="(row, rowIndex) in maze">
          <div
            v-for="(val, columnIndex) in row"
            :class="getCellClass(val, mazeIndex, rowIndex, columnIndex)"
          >
            {{ rowIndex % 2 == 0 && columnIndex % 2 == 0 ? "•" : "" }}
          </div>
        </template>
      </div>
    </div>
  </ModuleBase>
</template>

<script setup lang="ts">
import ModuleBase from "@/page/ModuleBase.vue";

const title = "Maze";
const mazes: boolean[][][] = [
  [
    [false, false, false, false, false, true, false, false, false, false, false],
    [false, true, true, true, false, true, false, true, true, true, true],
    [false, true, false, false, false, true, false, false, false, false, false],
    [false, true, false, true, true, true, true, true, true, true, false],
    [false, true, false, false, false, true, false, false, false, false, false],
    [false, true, true, true, false, true, false, true, true, true, false],
    [false, true, false, false, false, false, false, true, false, false, false],
    [false, true, true, true, true, true, true, true, true, true, false],
    [false, false, false, false, false, true, false, false, false, true, false],
    [false, true, true, true, false, true, false, true, true, true, false],
    [false, false, false, true, false, false, false, true, false, false, false],
  ],
  [
    [false, false, false, false, false, true, false, false, false, false, false],
    [true, true, false, true, true, true, false, true, false, true, true],
    [false, false, false, true, false, false, false, true, false, false, false],
    [false, true, true, true, false, true, true, true, true, true, false],
    [false, true, false, false, false, true, false, false, false, false, false],
    [false, true, false, true, true, true, false, true, true, true, false],
    [false, false, false, true, false, false, false, true, false, true, false],
    [false, true, true, true, false, true, true, true, false, true, false],
    [false, true, false, true, false, true, false, false, false, true, false],
    [false, true, false, true, false, true, false, true, true, true, false],
    [false, true, false, false, false, true, false, false, false, false, false],
  ],
  [
    [false, false, false, false, false, true, false, true, false, false, false],
    [false, true, true, true, false, true, false, true, false, true, false],
    [false, true, false, true, false, true, false, false, false, true, false],
    [true, true, false, true, false, true, true, true, true, true, false],
    [false, false, false, true, false, true, false, false, false, true, false],
    [false, true, false, true, false, true, false, true, false, true, false],
    [false, true, false, true, false, true, false, true, false, true, false],
    [false, true, false, true, false, true, false, true, false, true, false],
    [false, true, false, false, false, true, false, true, false, true, false],
    [false, true, true, true, true, true, false, true, false, true, false],
    [false, false, false, false, false, false, false, true, false, false, false],
  ],
  [
    [false, false, false, true, false, false, false, false, false, false, false],
    [false, true, false, true, true, true, true, true, true, true, false],
    [false, true, false, true, false, false, false, false, false, false, false],
    [false, true, false, true, false, true, true, true, true, true, false],
    [false, true, false, false, false, true, false, false, false, true, false],
    [false, true, true, true, true, true, false, true, true, true, false],
    [false, true, false, false, false, false, false, false, false, false, false],
    [false, true, true, true, true, true, true, true, true, true, false],
    [false, false, false, false, false, false, false, false, false, true, false],
    [false, true, true, true, true, true, true, true, false, true, false],
    [false, false, false, false, false, true, false, false, false, true, false],
  ],
  [
    [false, false, false, false, false, false, false, false, false, false, false],
    [true, true, true, true, true, true, true, true, false, true, false],
    [false, false, false, false, false, false, false, false, false, true, false],
    [false, true, true, true, true, true, false, true, true, true, true],
    [false, false, false, true, false, false, false, true, false, false, false],
    [false, true, false, true, true, true, true, true, false, true, false],
    [false, true, false, false, false, false, false, true, false, true, false],
    [false, true, true, true, true, true, false, true, true, true, false],
    [false, true, false, false, false, false, false, false, false, true, false],
    [false, true, false, true, true, true, true, true, true, true, false],
    [false, true, false, false, false, false, false, false, false, false, false],
  ],
  [
    [false, true, false, false, false, true, false, false, false, false, false],
    [false, true, false, true, false, true, true, true, false, true, false],
    [false, true, false, true, false, true, false, false, false, true, false],
    [false, true, false, true, false, true, false, true, true, true, false],
    [false, false, false, true, false, true, false, true, false, false, false],
    [false, true, true, true, true, true, false, true, false, true, true],
    [false, false, false, true, false, false, false, true, false, true, false],
    [true, true, false, true, false, true, false, true, false, true, false],
    [false, false, false, true, false, true, false, true, false, false, false],
    [false, true, true, true, true, true, false, true, true, true, false],
    [false, false, false, false, false, false, false, true, false, false, false],
  ],
  [
    [false, false, false, false, false, false, false, true, false, false, false],
    [false, true, true, true, true, true, false, true, false, true, false],
    [false, true, false, false, false, true, false, false, false, true, false],
    [false, true, false, true, true, true, true, true, true, true, false],
    [false, false, false, true, false, false, false, true, false, false, false],
    [true, true, true, true, false, true, true, true, false, true, true],
    [false, false, false, true, false, false, false, false, false, true, false],
    [false, true, false, true, false, true, true, true, true, true, false],
    [false, true, false, true, false, false, false, false, false, true, false],
    [false, true, true, true, true, true, true, true, false, true, false],
    [false, false, false, false, false, false, false, false, false, false, false],
  ],
  [
    [false, true, false, false, false, false, false, true, false, false, false],
    [false, true, false, true, true, true, false, true, false, true, false],
    [false, false, false, false, false, true, false, false, false, true, false],
    [false, true, true, true, true, true, true, true, true, true, false],
    [false, true, false, false, false, false, false, false, false, true, false],
    [false, true, false, true, true, true, true, true, false, true, false],
    [false, true, false, false, false, true, false, false, false, false, false],
    [false, true, true, true, false, true, true, true, true, true, true],
    [false, true, false, true, false, false, false, false, false, false, false],
    [false, true, false, true, true, true, true, true, true, true, true],
    [false, false, false, false, false, false, false, false, false, false, false],
  ],
  [
    [false, true, false, false, false, false, false, false, false, false, false],
    [false, true, false, true, true, true, true, true, false, true, false],
    [false, true, false, true, false, false, false, true, false, true, false],
    [false, true, false, true, false, true, true, true, false, true, false],
    [false, false, false, false, false, true, false, false, false, true, false],
    [false, true, true, true, true, true, false, true, true, true, false],
    [false, true, false, true, false, false, false, true, false, false, false],
    [false, true, false, true, false, true, true, true, true, true, false],
    [false, true, false, true, false, true, false, false, false, true, false],
    [false, true, false, true, false, true, false, true, false, true, true],
    [false, false, false, true, false, false, false, true, false, false, false],
  ],
];

const mazeCircles: { col: number; row: number }[][] = [
  [
    { col: 0, row: 2 },
    { col: 10, row: 4 },
  ],
  [
    { col: 2, row: 6 },
    { col: 8, row: 2 },
  ],
  [
    { col: 6, row: 6 },
    { col: 10, row: 6 },
  ],
  [
    { col: 0, row: 0 },
    { col: 0, row: 6 },
  ],
  [
    { col: 8, row: 4 },
    { col: 6, row: 10 },
  ],
  [
    { col: 4, row: 8 },
    { col: 8, row: 0 },
  ],
  [
    { col: 2, row: 0 },
    { col: 2, row: 10 },
  ],
  [
    { col: 4, row: 6 },
    { col: 6, row: 0 },
  ],
  [
    { col: 0, row: 8 },
    { col: 4, row: 2 },
  ],
];

function isCircle(mazeIndex: number, rowIndex: number, columnIndex: number): boolean {
  let maze = mazeCircles.at(mazeIndex);
  if (maze === undefined) {
    return false;
  }

  for (let index = 0; index < maze.length; index++) {
    const circle = maze.at(index);
    if (circle === undefined) {
      continue;
    }

    if (circle.col === columnIndex && circle.row === rowIndex) {
      return true;
    }
  }
  return false;
}

function getCellClass(
  val: boolean,
  mazeIndex: number,
  rowIndex: number,
  columnIndex: number,
): string {
  if (val) {
    return "bg-amber-400";
  }

  if (isCircle(mazeIndex, rowIndex, columnIndex)) {
    return "bg-amber-800";
  }

  return "";
}
</script>
