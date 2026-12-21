import { describe, expect, it } from "vitest";
import { selectRow, type Row } from "../src/model";
const rows: Row[] = [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }, { id: "d", label: "D" }];
describe("range selection", () => {
  it("selects the visible range from the anchor in display order", () => {
    const start = selectRow({ ids: [], anchorId: null }, rows, "a", false);
    expect(selectRow(start, rows, "c", true)).toEqual({ ids: ["a", "b", "c"], anchorId: "a" });
  });
  it("uses the current sorted order and preserves hidden selections", () => {
    const visible = [rows[3], rows[1], rows[0]];
    expect(selectRow({ ids: ["c", "d"], anchorId: "d" }, visible, "a", true)).toEqual({ ids: ["c", "d", "b", "a"], anchorId: "d" });
  });
  it("starts a new selection when the anchor is filtered out", () => {
    expect(selectRow({ ids: ["c"], anchorId: "c" }, [rows[0], rows[1]], "b", true)).toEqual({ ids: ["c", "b"], anchorId: "b" });
  });
});
