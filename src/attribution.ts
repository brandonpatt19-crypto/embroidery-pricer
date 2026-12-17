export const sources = ["organic_or_direct", "outreach", "demo", "paid_search"] as const;
export type Source = (typeof sources)[number];
export const attributedEvents = ["unique_session", "qualified_copy", "qualified_print"] as const;
export const feedbackReasons = ["rates", "job_options", "quote_output", "other"] as const;
export function quoteFeedbackEvents(vote: string, reason: string): string[] {
  if (vote === "yes") return ["feedback_yes"];
  if (vote !== "not_yet") return [];
  return ["feedback_not_yet", ...((feedbackReasons as readonly string[]).includes(reason) ? [`feedback_reason_${reason}`] : [])];
}
const sourceKey = "embroidery_pricer_source_v1";

export function isSource(value: unknown): value is Source {
  return typeof value === "string" && (sources as readonly string[]).includes(value);
}

/** Pin one source for the tab session. Untagged is not evidence of organic search. */
export function sessionSource(search: string, storage?: Pick<Storage, "getItem" | "setItem">): Source {
  const labels = new URLSearchParams(search).getAll("ec_source");
  const tag = labels.length === 1 ? labels[0] : "";
  const source = tag === "outreach" || tag === "demo" || tag === "paid_search" ? tag : "organic_or_direct";
  try {
    const existing = storage?.getItem(sourceKey);
    if (isSource(existing)) return existing;
    storage?.setItem(sourceKey, source);
  } catch {
    // Use the current page's source when storage is blocked.
  }
  return source;
}

export function browserSource(): Source {
  try {
    return sessionSource(window.location.search, window.sessionStorage);
  } catch {
    return sessionSource(window.location.search);
  }
}
