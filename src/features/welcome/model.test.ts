import { expect, test } from "vitest";
import { welcomeSchema } from "./model";

test("rejects empty names and normalizes valid names", () => {
  expect(welcomeSchema.safeParse({ name: " " }).success).toBe(false);
  expect(welcomeSchema.parse({ name: " Ada " })).toEqual({ name: "Ada" });
});
