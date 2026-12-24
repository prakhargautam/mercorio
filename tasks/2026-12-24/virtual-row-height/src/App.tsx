import { useMemo, useState } from "react";
import { layoutRows, ROW_HEIGHT, EXPANDED_HEIGHT, type Row } from "./model";
const rows: Row[] = Array.from({ length: 80 }, (_, i) => ({ id: "p" + i, label: "Project " + String(i + 1).padStart(2, "0") }));
const viewport = 320;
export function App() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scroll, setScroll] = useState(0);
  const layout = useMemo(() => layoutRows(rows, expanded), [expanded]);
  const last = layout[layout.length - 1];
  const visible = layout.filter(row => row.top + row.height >= scroll && row.top <= scroll + viewport);
  return <main><p className="eyebrow">PROJECT DIRECTORY · WINDOWED LIST</p><h1>Project activity</h1>
    <p>Expand a row and scroll. The rows below it should move down.</p>
    <div className="viewport" onScroll={e => setScroll(e.currentTarget.scrollTop)}>
      <div className="canvas" style={{ height: last ? last.top + last.height : 0 }}>
      {visible.map(row => <article key={row.id} style={{ top: row.top, height: expanded === row.id ? EXPANDED_HEIGHT : ROW_HEIGHT }}>
        <button onClick={() => setExpanded(expanded === row.id ? null : row.id)} aria-expanded={expanded === row.id}>{row.label} {expanded === row.id ? "−" : "+"}</button>
        {expanded === row.id && <p>Recent activity and project details for {row.label}.</p>}
      </article>)}</div>
    </div></main>;
}
