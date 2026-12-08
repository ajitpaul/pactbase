import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "./button";

test("defaults to a non-submitting button", () => {
  expect(renderToStaticMarkup(<Button>Save</Button>)).toContain(
    'type="button"',
  );
});

test("preserves native disabled semantics", () => {
  expect(renderToStaticMarkup(<Button disabled>Save</Button>)).toContain(
    'disabled=""',
  );
});
