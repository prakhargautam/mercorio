import { useState } from "react";
import { applySaveResponse, type EditorState } from "./model";
const initial: EditorState = { draft: "Atlas", revision: 0, savedName: "Atlas", status: "idle" };
export function App() {
  const [state, setState] = useState(initial);
  function save() {
    const response = { revision: state.revision, name: state.draft };
    setState(current => ({ ...current, status: "saving" }));
    setTimeout(() => setState(current => applySaveResponse(current, response)), response.revision % 2 ? 1200 : 250);
  }
  return <main><p className="eyebrow">PROJECT SETTINGS · SAVE</p><h1>Edit project name</h1>
    <p>Save a name, change it again, and save before the first request finishes.</p>
    <section><label>Project name<input value={state.draft} onChange={e => setState(current => ({
      ...current, draft: e.target.value, revision: current.revision + 1, status: "idle"
    }))} /></label><button onClick={save}>Save name</button>
      <p role="status">Status: {state.status}</p><p>Last saved name: {state.savedName}</p></section>
  </main>;
}
