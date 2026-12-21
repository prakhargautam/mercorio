import { describe, expect, it } from "vitest";
import { mergePage } from "../src/model";
const current = [{ id: "p1", name: "Atlas" }, { id: "p2", name: "Beacon" }];
const incoming = [{ id: "p2", name: "Beacon updated" }, { id: "p3", name: "Cedar" }];
describe("cursor page merging", () => {
  it("keeps existing order and updates overlapping records", () => expect(mergePage(current, incoming)).toEqual([{ id: "p1", name: "Atlas" }, { id: "p2", name: "Beacon updated" }, { id: "p3", name: "Cedar" }]));
  it("does not duplicate a retried page", () => {
    const merged = mergePage(current, incoming);
    expect(mergePage(merged, incoming)).toEqual(merged);
  });
  it("does not mutate the original list", () => {
    mergePage(current, incoming);
    expect(current[1].name).toBe("Beacon");
    expect(current).toHaveLength(2);
  });
});
