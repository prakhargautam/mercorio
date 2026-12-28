import { describe, expect, it } from "vitest";
import { visibleColumns, type Column } from "../src/model";
const columns: Column[] = [
  { key: "name", label: "Project", minWidth: 0, required: true },
  { key: "team", label: "Team", minWidth: 620 },
  { key: "status", label: "Status", minWidth: 480 },
  { key: "actions", label: "Actions", minWidth: 768, required: true }
];
describe("responsive columns", () => {
  it("keeps required columns at narrow widths", () => expect(visibleColumns(columns, 320).map(c => c.key)).toEqual(["name", "actions"]));
  it("includes optional columns at their threshold", () => expect(visibleColumns(columns, 480).map(c => c.key)).toEqual(["name", "status", "actions"]));
  it("preserves configuration order at wide widths", () => expect(visibleColumns(columns, 900)).toEqual(columns));
});
