import { describe, expect, it } from "vitest";
import { markRead, type Inbox } from "../src/model";
const inbox: Inbox = { unreadTotal: 8, page: [
  { id: "a", text: "A", read: false }, { id: "b", text: "B", read: true }
] };
describe("notification unread totals", () => {
  it("decrements the global count for a newly read item", () => {
    const next = markRead(inbox, "a");
    expect(next.unreadTotal).toBe(7);
    expect(next.page[0].read).toBe(true);
  });
  it("does not decrement an already read item", () => expect(markRead(inbox, "b").unreadTotal).toBe(8));
  it("leaves the count unchanged for an unknown item", () => expect(markRead(inbox, "missing")).toEqual(inbox));
  it("does not count the same read twice", () => {
    const next = markRead(inbox, "a");
    expect(markRead(next, "a").unreadTotal).toBe(7);
  });
});
