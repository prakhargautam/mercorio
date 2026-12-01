import { describe, expect, it } from "vitest";
import { resolveFlag } from "../src/model";
describe("feature flag precedence",()=>{
 it("honors an explicit user false over organization true",()=>expect(resolveFlag({user:false,organization:true,default:false})).toBe(false));
 it("uses organization setting when no user override exists",()=>expect(resolveFlag({organization:true,default:false})).toBe(true));
 it("uses the default when neither scope is configured",()=>expect(resolveFlag({default:true})).toBe(true));
});