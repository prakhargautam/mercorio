import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Field } from "../src/Field";
describe("field associations", () => {
  it("gives each field a distinct input and hint", () => {
    const html = renderToStaticMarkup(<><Field label="Workspace" hint="Workspace hint" /><Field label="Project" hint="Project hint" /></>);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    expect(ids).toHaveLength(4);
    expect(new Set(ids).size).toBe(4);
    for (const match of html.matchAll(/(?:for|aria-describedby)="([^"]+)"/g)) expect(ids).toContain(match[1]);
  });
});
