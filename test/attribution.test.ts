import { describe, expect, it } from "vitest";
import { quoteFeedbackEvents, sessionSource } from "../src/attribution";
import worker, { type Env } from "../src/worker-entry";

describe("first-party quote measurement", () => {
  it("allows only supported tags and pins the first source per tab", () => {
    const storage = new Map<string, string>();
    const tab = { getItem: (k: string) => storage.get(k) ?? null, setItem: (k: string, v: string) => { storage.set(k, v); } };
    expect(sessionSource("?ec_source=outreach", tab)).toBe("outreach");
    expect(sessionSource("?ec_source=paid_search", tab)).toBe("outreach");
    expect(sessionSource("?ec_source=paid_search")).toBe("paid_search");
    expect(sessionSource("?ec_source=demo")).toBe("demo");
    expect(sessionSource("?ec_source=outreach&ec_source=paid_search")).toBe("organic_or_direct");
    expect(sessionSource("?ec_source=customer@example.com")).toBe("organic_or_direct");
  });

  it("uses only predefined answers and rejects feedback text", () => {
    expect(quoteFeedbackEvents("yes", "rates")).toEqual(["feedback_yes"]);
    expect(quoteFeedbackEvents("not_yet", "rates")).toEqual(["feedback_not_yet", "feedback_reason_rates"]);
    expect(quoteFeedbackEvents("not_yet", "customer@example.com")).toEqual(["feedback_not_yet"]);
    expect(quoteFeedbackEvents("no", "other")).toEqual([]);
  });

  it("counts only bounded source buckets, keeps existing totals, and doesn't retain quote details", async () => {
    let saved = JSON.stringify({ startedAt: "2026-11-23", counts: { quote_printed: 4 }, byPage: { "/": 8 } });
    const env: Env = {
      ASSETS: { fetch: async () => new Response("not found", { status: 404 }) },
      TELEMETRY_KV: { get: async () => saved, put: async (_k, value) => { saved = value; } }
    };
    const post = (body: object) => worker.fetch(new Request("https://local.test/api/event", {
      method: "POST", body: JSON.stringify(body)
    }), env);
    expect((await post({ events: ["page_view", "unique_session", "unique_session"], page: "/", source: "outreach" })).ok).toBe(true);
    await post({ event: "quote_printed", source: "outreach" }); // unedited sample
    await post({ event: "qualified_print", source: "outreach", stitchCount: 19273, name: "PRIVATE_CUSTOMER" });
    await post({ event: "qualified_copy", source: "paid_search" });
    await post({ event: "qualified_copy", source: "__proto__" });
    await post({ events: quoteFeedbackEvents("not_yet", "job_options"), source: "demo", note: "PRIVATE_CUSTOMER" });
    const api = await worker.fetch(new Request("https://local.test/api/stats"), env);
    const result = await api.json();
    expect(result.counts).toMatchObject({ quote_printed: 5, unique_session: 1, feedback_not_yet: 1, feedback_reason_job_options: 1 });
    expect(result.byPage).toEqual({ "/": 9 });
    expect(result.bySource).toEqual({ outreach: { unique_session: 1, qualified_print: 1 }, paid_search: { qualified_copy: 1 } });
    expect(saved).not.toMatch(/PRIVATE_CUSTOMER|19273|__proto__/);
  });
});
