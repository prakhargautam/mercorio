export type Column = { key: "name" | "team" | "status" | "actions"; label: string; minWidth: number; required?: boolean };
export function visibleColumns(columns: Column[], width: number): Column[] {
  // Intentional bug: narrow layouts keep only the first column and hide required actions.
  return width >= 768 ? columns : columns.slice(0, 1);
}
