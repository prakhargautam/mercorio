import { describe, expect, it } from "vitest";
import { commit, undo, redo, type History } from "../src/model";
const initial: History<string> = { past: [], present: "A", future: [] };
describe("editor history", () => {
  it("undoes and redoes an edit", () => {
    const edited = commit(initial, "B");
    expect(undo(edited).present).toBe("A");
    expect(redo(undo(edited)).present).toBe("B");
  });
  it("clears redo after a new edit", () => {
    const branched = commit(undo(commit(initial, "B")), "C");
    expect(branched.future).toEqual([]);
    expect(redo(branched).present).toBe("C");
  });
  it("handles empty history", () => {
    expect(undo(initial)).toEqual(initial);
    expect(redo(initial)).toEqual(initial);
  });
});
