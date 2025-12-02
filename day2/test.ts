import { assertArrayIncludes, assertEquals } from "@std/assert";
import {
  findInvalidDoubleIdsAmount,
  findInvalidRepeatedIdsAmount,
  getInvalidDoubleIdsForRange,
  getInvalidRepeatedIdsForRange,
  IDs,
  Range,
} from "./main.ts";
import { createLoader } from "../utils.ts";

const load = createLoader(import.meta.url);

const example = load("example");

const part1RangesWithIds: { range: Range; ids: IDs }[] = [
  { range: { start: 11, end: 22 }, ids: [11, 22] },
  { range: { start: 95, end: 115 }, ids: [99] },
  { range: { start: 998, end: 1012 }, ids: [1010] },
  { range: { start: 1188511880, end: 1188511890 }, ids: [1188511885] },
  { range: { start: 222220, end: 222224 }, ids: [222222] },
  { range: { start: 1698522, end: 1698528 }, ids: [] },
  { range: { start: 446443, end: 446449 }, ids: [446446] },
  { range: { start: 38593856, end: 38593862 }, ids: [38593859] },
];

for (const testcase of part1RangesWithIds) {
  const testId = `${testcase.range.start}-${testcase.range.end}`;
  Deno.test(`Example Part 1 Invalid Id ${testId}`, function findInvalidIds() {
    assertArrayIncludes(
      getInvalidDoubleIdsForRange(testcase.range),
      testcase.ids,
    );
  });
}

Deno.test("Example Part 1 Amount", function amountTest() {
  assertEquals(
    findInvalidDoubleIdsAmount(example),
    1227775554,
  );
});

const part2RangesWithIds: { range: Range; ids: IDs }[] = [
  { range: { start: 11, end: 23 }, ids: [11, 22] },
  { range: { start: 95, end: 115 }, ids: [99, 111] },
  { range: { start: 998, end: 1012 }, ids: [999, 1010] },
  { range: { start: 1188511880, end: 1188511890 }, ids: [1188511885] },
  { range: { start: 222220, end: 222224 }, ids: [222222] },
  { range: { start: 1698522, end: 1698528 }, ids: [] },
  { range: { start: 446443, end: 446449 }, ids: [446446] },
  { range: { start: 38593856, end: 38593862 }, ids: [38593859] },
  { range: { start: 565653, end: 565659 }, ids: [565656] },
  { range: { start: 824824821, end: 824824827 }, ids: [824824824] },
  { range: { start: 2121212118, end: 2121212124 }, ids: [2121212121] },
];

for (const testcase of part2RangesWithIds) {
  const testId = `${testcase.range.start}-${testcase.range.end}`;
  Deno.test(`Example Part 2 Invalid Id "${testId}"`, function findInvalidIds() {
    assertArrayIncludes(
      getInvalidRepeatedIdsForRange(testcase.range).map(ids => ids.id),
      testcase.ids,
    );
  });
}

Deno.test("Example Part 2 Amount", function amountTest() {
  assertEquals(
    findInvalidRepeatedIdsAmount(example),
    4174379265,
  );
});
