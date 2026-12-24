export type Project = { id: string; name: string };
export type ArchiveResult = { id: string; status: "archived" | "failed" };
export function reconcileArchive(projects: Project[], selectedIds: string[], results: ArchiveResult[]) {
  // Intentional bug: all selected projects disappear even if the archive failed.
  return { projects: projects.filter(project => !selectedIds.includes(project.id)), selectedIds: [] as string[] };
}
