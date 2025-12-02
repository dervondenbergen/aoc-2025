import { createLoader, sum, transform } from "../utils.ts";
const load = createLoader(import.meta.url);

export interface Range {
  start: number;
  end: number;
}

export type IDs = number[];

export function getRangesFromIdRangeList(idRangesList: string): Range[] {
  const rangeStrings = idRangesList.trim().split(",");
  return rangeStrings.map((rangeString) => {
    const start = parseInt(rangeString.split("-")[0]);
    const end = parseInt(rangeString.split("-")[1]);

    return {
      start,
      end,
    };
  });
}

export function getInvalidDoubleIdsForRange(range: Range): IDs {
  const invalidIds: IDs = [];

  for (let id = range.start; id <= range.end; id++) {
    const idAsString = String(id);
    if (idAsString.length % 2 === 0) {
      const leftPart = idAsString.slice(0, idAsString.length / 2);
      const rightPart = idAsString.slice(idAsString.length / 2);

      if (leftPart === rightPart) {
        // console.debug("Invalid ID", id, leftPart)
        invalidIds.push(id);
      }
    }
  }

  return invalidIds;
}

function allItemsTheSame<T>(items: T[]): boolean {
  // console.log("allItemsTheSame", items)

  return items.length > 1 && items.every((item) => item === items.at(0));
}

export function sliceEquallyParts(string: string, size: number): string[] {
  // console.log("sliceEquallyParts", string, size)

  const parts = [""];

  for (const letter of string) {
    const lastIndex = parts.length - 1;
    if (parts[lastIndex].length < size) {
      parts[lastIndex] += letter;
    } else {
      parts.push(letter);
    }
  }

  return parts;
}

export function checkIfIdHasRepeatedParts(id: number, parts: number): boolean {
  const idAsString = String(id);

  if (idAsString.length % parts === 0) {
    // console.log("IDs are so long, that it is splittable by", parts);
    // console.log("Give me parts which are", parts, "long, those will be ", idAsString.length / parts, "parts")
    const slices = sliceEquallyParts(idAsString, parts);
    const equal = allItemsTheSame(slices);
    // console.log("slices", slices, "equal", equal);
    return equal;
  }

  return false;
}

export function getInvalidRepeatedIdsForRange(range: Range) {
  const invalidIds: {id: number, parts: number}[] = [];

  for (let id = range.start; id <= range.end; id++) {
    if (checkIfIdHasRepeatedParts(id, 5)) {
      invalidIds.push({ id: id, parts: 5 });
      break;
    }
    if (checkIfIdHasRepeatedParts(id, 4)) {
      invalidIds.push({ id: id, parts: 4 });
      break;
    }
    if (checkIfIdHasRepeatedParts(id, 3)) {
      invalidIds.push({ id: id, parts: 3 });
      break;
    }
    if (checkIfIdHasRepeatedParts(id, 2)) {
      invalidIds.push({ id: id, parts: 2 });
      break;
    }
    if (checkIfIdHasRepeatedParts(id, 1)) {
      invalidIds.push({ id: id, parts: 1 });
    }
  }

  return invalidIds;
}

export function findInvalidDoubleIdsAmount(idRangesList: string): number {
  const ranges = getRangesFromIdRangeList(idRangesList);
  const invalidIds = ranges.flatMap(getInvalidDoubleIdsForRange);
  return sum(invalidIds);
}

export function findInvalidRepeatedIdsAmount(idRangesList: string): number {
  const ranges = getRangesFromIdRangeList(idRangesList);

  const invalidIds = ranges.flatMap(range => {
    const ids = getInvalidRepeatedIdsForRange(range).map(ids => ids.id);
    // console.log("For Range", range, "there are IDs", ids);
    return ids;
  })

  return sum(invalidIds);
}

if (import.meta.main) {
  console.log(
    "Amount for Example Part 1 is",
    findInvalidDoubleIdsAmount(load("example")),
  );
  console.log(
    "Amount for Input Part 1 is",
    findInvalidDoubleIdsAmount(load("input")),
  );
  console.log(
    "Amount for Example Part 2 is",
    findInvalidRepeatedIdsAmount(load("example")),
  );
  console.log(
    "Amount for Input Part 2 is",
    findInvalidRepeatedIdsAmount(load("input")),
  );
}
