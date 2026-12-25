import { useState } from "react";
import { commit, undo, redo, type History } from "./model";
type Settings = { title: string; density: "comfortable" | "compact" };
const initial: History<Settings> = { past: [], present: { title: "Project overview", density: "comfortable" }, future: [] };
export function App() {
  const [history, setHistory] = useState(initial);
  const current = history.present;
  return <main><p className="eyebrow">DESIGN SETTINGS · EDITOR</p><h1>Configure a view</h1>
    <p>Edit the title or density, undo, then make a different edit.</p>
    <section><label>View title<input value={current.title} onChange={e => setHistory(h => commit(h, { ...h.present, title: e.target.value }))} /></label>
    <label>Density<select value={current.density} onChange={e => setHistory(h => commit(h, { ...h.present, density: e.target.value as Settings["density"] }))}>
      <option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
    <div className="actions"><button disabled={!history.past.length} onClick={() => setHistory(undo)}>Undo</button>
      <button disabled={!history.future.length} onClick={() => setHistory(redo)}>Redo</button></div></section>
    <section><strong>Preview</strong><p>{current.title} · {current.density}</p></section>
  </main>;
}
