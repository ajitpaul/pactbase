import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { App } from "./app";

test("renders the starter heading and main landmark", () => {
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain("<main ");
  expect(html).toContain(">Pactbase</h1>");
  expect(html).toContain('aria-pressed="false"');
});
