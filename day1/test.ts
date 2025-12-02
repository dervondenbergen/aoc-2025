import { assertEquals } from "@std/assert";
import { getDoorPassword } from "./main.ts";
import { createLoader } from "../utils.ts";

const load = createLoader(import.meta.url);

const example = load("example");

Deno.test("Example Part 1 Password", function passwordTest() {
  assertEquals(
    getDoorPassword(example),
    3
  );
});

const input = load("input");

Deno.test("Input Part 1 Password", function passwordTest() {
  assertEquals(
    getDoorPassword(input),
    1081
  );
});
