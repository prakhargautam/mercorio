import { useState } from "react";
import { selectRow, type Row, type Selection } from "./model";
const rows: Row[] = [{ id: "p1", label: "Atlas" }, { id: "p2", label: "Beacon" }, { id: "p3", label: "Cedar" }, { id: "p4", label: "Delta" }, { id: "p5", label: "Elm" }];
export function App() {
  const [selection, setSelection] = useState<Selection>({ ids: [], anchorId: null });
  const [reverse, setReverse] = useState(false);
  const [filter, setFilter] = useState("");
  const visible = rows.filter(row => row.label.toLowerCase().includes(filter.toLowerCase()));
  if (reverse) visible.reverse();
  return <main><p className="eyebrow">PROJECTS · BULK ACTIONS</p><h1>Select a range of projects</h1>
    <p>Click a row, then hold Shift and click another visible row.</p>
    <div className="controls"><input aria-label="Filter projects" placeholder="Filter projects" value={filter} onChange={e => setFilter(e.target.value)} />
      <button onClick={() => setReverse(value => !value)}>Reverse order</button></div>
    <section>{visible.map(row => <label key={row.id}>
      <input type="checkbox" checked={selection.ids.includes(row.id)} onChange={() => {}}
        onClick={e => { const shift = e.shiftKey; setSelection(current => selectRow(current, visible, row.id, shift)); }} />
      {row.label}
    </label>)}</section>
    <p aria-live="polite">{selection.ids.length} selected</p>
    <button onClick={() => setSelection({ ids: [], anchorId: null })}>Clear selection</button>
  </main>;
}
