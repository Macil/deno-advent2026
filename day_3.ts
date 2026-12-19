import { assertEquals } from "@std/assert";
import { runPart } from "@macil/aocd";
import { CharacterGrid, GridLocation, Vector } from "@macil/grid";

function part1(input: string): number {
  const grid = CharacterGrid.fromString(input);
  return grid.valuesWithLocations()
    .filter(({ value, location }) =>
      value === "#" &&
      location.column < grid.dimensions.columns - 1 &&
      location.row < grid.dimensions.rows - 1
    )
    .map(({ location }) => {
      // count number of squares with this position as the top left.
      let count = 0;
      // check for squares of each possible width.
      const maxWidth = Math.min(
        grid.dimensions.rows - location.row,
        grid.dimensions.columns - location.column,
      );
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

function part2(input: string): number {
  const grid = CharacterGrid.fromString(input);
  return grid.valuesWithLocations()
    .filter(({ value, location }) =>
      value === "#" &&
      location.column < grid.dimensions.columns - 1 &&
      location.row < grid.dimensions.rows - 1
    )
    .map(({ location }) => {
      // count number of squares with this position as the top left (or top).
      let count = 0;
      // iterate over possible locations of the top right (or right) corner.
      const topRight = new GridLocation(0, 0);
      for (
        topRight.row = location.row;
        // top right corner can't be in bottom row
        topRight.row < grid.dimensions.rows - 1;
        topRight.row++
      ) {
        for (
          topRight.column = location.column + 1;
          topRight.column < grid.dimensions.columns;
          topRight.column++
        ) {
          if (grid.get(topRight) === "#") {
            const topLeftToTopRight = topRight.subtract(location);
            const topLeftToBottomLeft = topLeftToTopRight.clockwise();
            if (
              grid.get(location.add(topLeftToBottomLeft)) === "#" &&
              grid.get(topRight.add(topLeftToBottomLeft)) === "#"
            ) {
              count++;
            }
          }
        }
      }
      return count;
    })
    .reduce((sum, count) => sum + count, 0);
}

if (import.meta.main) {
  runPart(2026, 3, 1, part1);
  runPart(2026, 3, 2, part2);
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

Deno.test("part2", async (t) => {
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
.#...
....#
.....
#....
...#.
`,
      1,
    ],
    [
      `\
..#..
.....
#...#
.....
..#..
`,
      1,
    ],
    [
      `\
....#..
.......
#......
.......
......#
.......
..#....
`,
      1,
    ],
    [
      `\
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`,
      6,
    ],
    [
      `\
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
      6,
    ],
    [
      `\
#.###
.##.#
##.##
.#.#.
.##.#
`,
      5,
    ],
    [
      `\
#######
#######
#######
#######
#######
#######
#######
`,
      196,
    ],
  ];
  for (const [i, [input, expectedResult]] of cases.entries()) {
    await t.step(`case ${i}`, () => {
      assertEquals(part2(input), expectedResult);
    });
  }
});
