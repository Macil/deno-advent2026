import { assertEquals } from "@std/assert";
import { runPart } from "@macil/aocd";
import { BinaryHeap } from "@std/data-structures/binary-heap";
import { ascend, descend } from "jsr:@std/data-structures/comparators";

function parse(input: string): number[] {
  return input.trimEnd().split("\n").map(Number);
}

function part1(input: string): number {
  const ids = parse(input);
  const counts = new Map<number, number>();
  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const heap = new BinaryHeap<number>((a, b) =>
    ascend(counts.get(a)!, counts.get(b)!)
  );
  for (const id of counts.keys()) {
    if (heap.length < 3) {
      heap.push(id);
    } else if (counts.get(id)! > counts.get(heap.peek()!)!) {
      heap.pop();
      heap.push(id);
    }
  }
  return heap.toArray().reduce((product, id) => product * id, 1);
}

function part2(input: string): number {
  const ids = parse(input);
  const counts = new Map<number, number>();
  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const heap = new BinaryHeap<number>((a, b) =>
    descend(counts.get(a)!, counts.get(b)!)
  );
  for (const id of counts.keys()) {
    if (heap.length < 3) {
      heap.push(id);
    } else if (counts.get(id)! < counts.get(heap.peek()!)!) {
      heap.pop();
      heap.push(id);
    }
  }
  return heap.toArray().reduce((product, id) => product * id, 1);
}

if (import.meta.main) {
  runPart(2026, 1, 1, part1);
  runPart(2026, 1, 2, part2);
}

const TEST_INPUT = `\
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

Deno.test("part1", () => {
  assertEquals(part1(TEST_INPUT), 186276);
});

Deno.test("part2", () => {
  assertEquals(part2(TEST_INPUT), 193050);
});
