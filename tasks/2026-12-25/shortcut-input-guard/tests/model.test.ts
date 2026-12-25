import { describe, expect, it } from "vitest";
import { canFocusSearch } from "../src/model";
describe("search shortcut", () => {
  it("allows the shortcut on the page", () => expect(canFocusSearch({ tagName: "BODY" })).toBe(true));
  it("ignores text inputs and textareas", () => {
    expect(canFocusSearch({ tagName: "INPUT" })).toBe(false);
    expect(canFocusSearch({ tagName: "TEXTAREA" })).toBe(false);
  });
  it("ignores editable content", () => expect(canFocusSearch({ tagName: "DIV", isContentEditable: true })).toBe(false));
});
