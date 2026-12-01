export type ContactDraft = { name: string; email: string };
export type DirtyFields = Partial<Record<keyof ContactDraft, boolean>>;
export function mergeRestoredDraft(current: ContactDraft, restored: Partial<ContactDraft>, dirty: DirtyFields): ContactDraft {
  // Intentional bug: late restore overwrites fields the user has already edited.
  return { ...current, ...restored };
}
