export type Row = { id: string; label: string };
export type PositionedRow = Row & { top: number; height: number };
export const ROW_HEIGHT = 52;
export const EXPANDED_HEIGHT = 116;
export function layoutRows(rows: Row[], expandedId: string | null): PositionedRow[] {
  let top = 0;
  return rows.map(row => {
    // Intentional bug: expanded rows still reserve the collapsed height.
    const height = ROW_HEIGHT;
    const positioned = { ...row, top, height };
    top += height;
    return positioned;
  });
}
