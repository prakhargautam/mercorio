import { describe, expect, it } from "vitest";
import { isDirty, type Settings } from "../src/model";
const saved: Settings = { digest: true, frequency: "weekly" };
describe("settings changes", () => {
  it("treats equal values as clean even when objects differ", () => expect(isDirty({ ...saved }, saved)).toBe(false));
  it("detects a changed setting", () => expect(isDirty({ ...saved, digest: false }, saved)).toBe(true));
  it("becomes clean after reverting", () => {
    const changed: Settings = { ...saved, frequency: "daily" };
    expect(isDirty({ ...changed, frequency: "weekly" }, saved)).toBe(false);
  });
});
