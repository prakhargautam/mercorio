import { describe, expect, it, vi } from "vitest";
import { createRequestLoader } from "../src/model";
describe("concurrent request sharing", () => {
  it("shares an in flight request for the same key", async () => {
    const fetcher = vi.fn(async (key: string) => ({ key }));
    const load = createRequestLoader(fetcher);
    const results = await Promise.all([load("p1"), load("p1")]);
    expect(results).toEqual([{ key: "p1" }, { key: "p1" }]);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("loads different keys independently", async () => {
    const fetcher = vi.fn(async (key: string) => key);
    const load = createRequestLoader(fetcher);
    expect(await Promise.all([load("p1"), load("p2")])).toEqual(["p1", "p2"]);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
  it("allows a retry after rejection", async () => {
    const fetcher = vi.fn().mockRejectedValueOnce(new Error("Unavailable")).mockResolvedValueOnce("ready");
    const load = createRequestLoader(fetcher);
    await expect(load("p1")).rejects.toThrow("Unavailable");
    await expect(load("p1")).resolves.toBe("ready");
  });
});
