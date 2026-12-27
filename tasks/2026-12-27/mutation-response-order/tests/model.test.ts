import { describe, expect, it } from "vitest";
import { applySaveResponse, type EditorState } from "../src/model";
const state: EditorState = { draft: "Cedar", revision: 2, savedName: "Atlas", status: "saving" };
describe("save response ordering", () => {
  it("ignores a response for an older edit", () => expect(applySaveResponse(state, { revision: 1, name: "Beacon" })).toEqual(state));
  it("accepts the current revision", () => expect(applySaveResponse(state, { revision: 2, name: "Cedar" })).toEqual({ ...state, savedName: "Cedar", status: "saved" }));
  it("keeps an unsaved draft when an older request finishes", () => {
    const edited: EditorState = { ...state, draft: "Delta", revision: 3, status: "idle" };
    expect(applySaveResponse(edited, { revision: 2, name: "Cedar" })).toEqual(edited);
  });
});
