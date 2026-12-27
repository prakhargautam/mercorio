export function updateAmountDraft(previous: string, next: string): string {
  // Intentional bug: converting on every keystroke removes decimal points and empty drafts.
  return String(Number(next));
}
