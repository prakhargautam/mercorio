export type Project = { id: string; name: string };
export function mergePage(current: Project[], incoming: Project[]): Project[] {
  // Intentional bug: overlapping or retried pages add duplicate project rows.
  return [...current, ...incoming];
}
