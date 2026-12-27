import { describe, expect, it } from "vitest";
import { scrollAfterPrepend } from "../src/model";
describe("scroll position after prepending", () => {
  it("compensates for the added content height", () => expect(scrollAfterPrepend(120, 900, 1260)).toBe(480));
  it("keeps the position when no content is added", () => expect(scrollAfterPrepend(80, 900, 900)).toBe(80));
  it("keeps the first visible message at the top", () => expect(scrollAfterPrepend(0, 900, 1200)).toBe(300));
});
