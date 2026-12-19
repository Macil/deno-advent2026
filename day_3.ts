import { assertEquals } from "@std/assert";
import { runPart } from "@macil/aocd";
import { CharacterGrid, Vector } from "@macil/grid";

function part1(input: string): number {
  const grid = CharacterGrid.fromString(input);
  return grid.valuesWithLocations()
    .filter(({ value }) => value === "#")
    .map(({ location }) => {
      // count number of squares with this position as the top left.
      // check for squares of each possible width.
      const maxWidth = Math.min(
        grid.dimensions.rows - location.row,
        grid.dimensions.columns - location.column,
      );
      let count = 0;
      for (let width = 2; width <= maxWidth; width++) {
        const offset = width - 1;
        if (
          grid.get(location.below(offset)) === "#" &&
          grid.get(location.right(offset)) === "#" &&
          grid.get(location.add(new Vector(offset, offset))) === "#"
        ) {
          count++;
        }
      }
      return count;
    })
    .reduce((sum, count) => sum + count, 0);
}

// function part2(input: string): number {
//   const grid = CharacterGrid.fromString(input);
//   throw new Error("TODO");
// }

if (import.meta.main) {
  runPart(2026, 3, 1, part1);
  // runPart(2026, 3, 2, part2);
}

Deno.test("part1", async (t) => {
  const cases: Array<[string, number]> = [
    [
      `\
#...#
.....
.....
.....
#...#
`,
      1,
    ],
    [
      `\
.#..#
.....
.....
.#..#
.....
`,
      1,
    ],
    [
      `\
.....
.....
.##..
.##..
.....
`,
      1,
    ],
    [
      `\
#.###
.##.#
##.##
.#.#.
.##.#
`,
      1,
    ],
    [
      `\
#..#
.##.
.##.
#..#
`,
      2,
    ],
    [
      `\
#...#
.....
..#.#
.....
#.#.#
`,
      2,
    ],
    [
      `\
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`,
      2,
    ],
    [
      `\
.##..
.##.#
.....
#.##.
..##.
`,
      2,
    ],
    [
      `\
#.#.#
.....
#.#.#
.....
#.#.#
`,
      5,
    ],
    [
      `\
#####
#####
#####
#####
#####
`,
      30,
    ],
  ];
  for (const [i, [input, expectedResult]] of cases.entries()) {
    await t.step(`case ${i}`, () => {
      assertEquals(part1(input), expectedResult);
    });
  }
});

// Deno.test("part2", () => {
//   assertEquals(part2(TEST_INPUT), 12);
// });
