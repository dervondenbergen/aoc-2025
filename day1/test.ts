import { assertEquals } from "@std/assert";
import { getDoorPassword } from "./main.ts";
import { createLoader } from "../utils.ts";

const load = createLoader(import.meta.url);

const example = load("example");

Deno.test("Example Password", function passwordTest() {
  assertEquals(
    getDoorPassword(example),
    3
  );
});

const input1 = load("input1");

Deno.test("Input 1 Password", function passwordTest() {
  assertEquals(
    getDoorPassword(input1),
    1081
  );
});
