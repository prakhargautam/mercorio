export type EditorState = { draft: string; revision: number; savedName: string; status: "idle" | "saving" | "saved" };
export type SaveResponse = { revision: number; name: string };
export function applySaveResponse(state: EditorState, response: SaveResponse): EditorState {
  // Intentional bug: a late response can replace the latest saved name and status.
  return { ...state, savedName: response.name, status: "saved" };
}
