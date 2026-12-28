export type Settings = { digest: boolean; frequency: "daily" | "weekly" };
export function isDirty(draft: Settings, saved: Settings): boolean {
  // Intentional bug: equal values in different objects are treated as changes.
  return draft !== saved;
}
