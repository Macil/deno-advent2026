import { assertEquals } from "@std/assert";
import { runPart } from "@macil/aocd";

const WAYPOINTS = ["r", "o", "y", "g", "b", "v"];

function parse(input: string): number[] {
  return Array.from(input.trimEnd()).map((c) => {
    const index = WAYPOINTS.indexOf(c);
    if (index === -1) {
      throw new Error(`Invalid waypoint: ${c}`);
    }
    return index;
  });
}

function part1(input: string): number {
  const instructions = parse(input);
  let distance = 0;
  for (const destWaypointColor of instructions) {
    const currentWaypointColor = distance % WAYPOINTS.length;
    let offset = destWaypointColor - currentWaypointColor;
    if (offset <= 0) {
      offset += WAYPOINTS.length;
    }
    distance += offset;
  }
  return distance;
}

// function part2(input: string): number {
//   const instructions = parse(input);
//   throw new Error("TODO");
// }

if (import.meta.main) {
  runPart(2026, 2, 1, part1);
  // runPart(2026, 2, 2, part2);
}

Deno.test("part1", async (t) => {
  const cases = {
    "obbvb": 16,
    "roygbv": 11,
    "vbgyor": 30,
    "vvvvvv": 35,
  };
  for (const [program, expectedResult] of Object.entries(cases)) {
    await t.step(program, () => {
      assertEquals(part1(program), expectedResult);
    });
  }
});

// Deno.test("part2", () => {
//   assertEquals(part2(TEST_INPUT), 12);
// });
