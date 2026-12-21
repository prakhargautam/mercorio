import { describe, expect, it } from "vitest";
import { buildPayload, visibleFields, type EventDraft } from "../src/model";
const draft: EventDraft = { title: "Weekly review", format: "remote", dialIn: "555 0100", room: "Studio A" };
describe("conditional event payload", () => {
  it("omits the hidden room for a remote event", () => expect(buildPayload(draft)).toEqual({ title: "Weekly review", format: "remote", dialIn: "555 0100" }));
  it("includes the room and omits dial in for an onsite event", () => expect(buildPayload({ ...draft, format: "onsite" })).toEqual({ title: "Weekly review", format: "onsite", room: "Studio A" }));
  it("uses the same field visibility as the form", () => expect(Object.keys(buildPayload(draft)).sort()).toEqual(visibleFields(draft).sort()));
});
