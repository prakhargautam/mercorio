import { describe, expect, it } from "vitest";
import { layoutRows, ROW_HEIGHT, EXPANDED_HEIGHT } from "../src/model";
const rows = [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }];
describe("windowed row layout", () => {
  it("positions collapsed rows consecutively", () => expect(layoutRows(rows, null).map(row => row.top)).toEqual([0, ROW_HEIGHT, ROW_HEIGHT * 2]));
  it("reserves the expanded height before positioning later rows", () => {
    const layout = layoutRows(rows, "a");
    expect(layout[0].height).toBe(EXPANDED_HEIGHT);
    expect(layout[1].top).toBe(EXPANDED_HEIGHT);
    expect(layout[2].top).toBe(EXPANDED_HEIGHT + ROW_HEIGHT);
  });
  it("returns to the compact layout after collapse", () => expect(layoutRows(rows, null)[1].top).toBe(ROW_HEIGHT));
});
