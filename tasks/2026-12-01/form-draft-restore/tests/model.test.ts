import { describe, expect, it } from "vitest";
import { mergeRestoredDraft } from "../src/model";
describe("late draft restore", () => {
 it("keeps a field the user edited while restore was pending", () => {
  expect(mergeRestoredDraft({name:"Riya",email:"new@example.test"},{name:"Saved name",email:"old@example.test"},{email:true})).toEqual({name:"Saved name",email:"new@example.test"});
 });
 it("fills untouched fields from the saved draft", () => {
  expect(mergeRestoredDraft({name:"",email:""},{name:"Saved name",email:"saved@example.test"},{})).toEqual({name:"Saved name",email:"saved@example.test"});
 });
});