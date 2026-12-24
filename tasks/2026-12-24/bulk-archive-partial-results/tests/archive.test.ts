import { describe, expect, it } from "vitest";
import { reconcileArchive } from "../src/model";
const projects = [{ id: "a", name: "Atlas" }, { id: "b", name: "Beacon" }, { id: "c", name: "Cedar" }];
describe("archive reconciliation", () => {
  it("removes successful projects and keeps failed projects selected", () => {
    expect(reconcileArchive(projects, ["a", "b"], [{ id: "a", status: "archived" }, { id: "b", status: "failed" }])).toEqual({
      projects: [projects[1], projects[2]], selectedIds: ["b"]
    });
  });
  it("keeps projects without a successful result", () => {
    expect(reconcileArchive(projects, ["b"], []).projects).toEqual(projects);
  });
  it("does not mutate the input list", () => {
    reconcileArchive(projects, ["a"], [{ id: "a", status: "archived" }]);
    expect(projects).toHaveLength(3);
  });
});
