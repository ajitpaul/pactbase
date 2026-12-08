import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Field } from "./field";
import { Input } from "./input";

test("associates labels and validation messages with an input", () => {
  const html = renderToStaticMarkup(
    <Field error="Required" id="name" label="Name">
      <Input aria-describedby="name-error" aria-invalid id="name" />
    </Field>,
  );
  expect(html).toContain('for="name"');
  expect(html).toContain('aria-describedby="name-error"');
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="name-error"');
  expect(html).toContain('role="alert"');
});
