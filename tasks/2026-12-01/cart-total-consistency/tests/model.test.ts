import { describe, expect, it } from "vitest";
import { calculateTotal } from "../src/model";
const cart=[{name:"Notebook",unitPrice:12,quantity:2},{name:"Pen set",unitPrice:8,quantity:1}];
describe("cart total",()=>{
 it("discounts merchandise before adding shipping",()=>expect(calculateTotal(cart,10,5)).toBe(33.8));
 it("recalculates when quantity changes",()=>expect(calculateTotal([{...cart[0],quantity:3}],0,5)).toBe(41));
 it("never returns a negative total",()=>expect(calculateTotal(cart,150,5)).toBe(5));
});