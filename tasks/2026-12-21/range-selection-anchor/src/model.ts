export type Row = { id: string; label: string };
export type Selection = { ids: string[]; anchorId: string | null };
export function selectRow(state: Selection, visibleRows: Row[], id: string, shift: boolean): Selection {
  // Intentional bug: shift selection toggles only the clicked row.
  const ids = state.ids.includes(id) ? state.ids.filter(value => value !== id) : [...state.ids, id];
  return { ids, anchorId: id };
}
