export type EventDraft = { title: string; format: "remote" | "onsite"; dialIn: string; room: string };
export function visibleFields(draft: EventDraft): Array<keyof EventDraft> {
  return ["title", "format", draft.format === "remote" ? "dialIn" : "room"];
}
export function buildPayload(draft: EventDraft): Partial<EventDraft> {
  // Intentional bug: hidden fields are included in the submitted payload.
  return { ...draft };
}
