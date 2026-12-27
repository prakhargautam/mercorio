import { describe, expect, it } from "vitest";
import { updateAmountDraft } from "../src/model";
describe("amount editing", () => {
  it("preserves a decimal point while typing", () => expect(updateAmountDraft("12", "12.")).toBe("12."));
  it("preserves an empty draft", () => expect(updateAmountDraft("12", "")).toBe(""));
  it("allows two decimal places", () => expect(updateAmountDraft("12.3", "12.34")).toBe("12.34"));
  it("keeps the previous value for invalid input", () => {
    expect(updateAmountDraft("12.34", "12.345")).toBe("12.34");
    expect(updateAmountDraft("12", "12x")).toBe("12");
    expect(updateAmountDraft("12", "-1")).toBe("12");
  });
});
