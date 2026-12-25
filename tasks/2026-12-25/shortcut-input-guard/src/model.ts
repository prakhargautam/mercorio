export type ShortcutTarget = { tagName?: string; isContentEditable?: boolean };
export function canFocusSearch(target: ShortcutTarget | null): boolean {
  // Intentional bug: the global shortcut also fires while typing in an editor.
  return true;
}
