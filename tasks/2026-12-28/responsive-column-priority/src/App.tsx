import { useState } from "react";
import { visibleColumns, type Column } from "./model";
const columns: Column[] = [
  { key: "name", label: "Project", minWidth: 0, required: true },
  { key: "team", label: "Team", minWidth: 620 },
  { key: "status", label: "Status", minWidth: 480 },
  { key: "actions", label: "Actions", minWidth: 768, required: true }
];
const projects = [{ name: "Atlas", team: "Design", status: "Active", actions: "View" }, { name: "Beacon", team: "Research", status: "Paused", actions: "View" }];
export function App() {
  const [width, setWidth] = useState(800);
  const [selected, setSelected] = useState("");
  const visible = visibleColumns(columns, width);
  return <main><p className="eyebrow">PROJECT DIRECTORY · TABLE</p><h1>Responsive columns</h1>
    <p>Adjust the preview width. Project and Actions should always remain available.</p>
    <label>Preview width: {width}px<input type="range" min="300" max="900" value={width} onChange={e => setWidth(Number(e.target.value))} /></label>
    <div className="table-wrap" style={{ width, maxWidth: "100%" }}><table><thead><tr>{visible.map(column => <th key={column.key}>{column.label}</th>)}</tr></thead>
      <tbody>{projects.map(project => <tr key={project.name}>{visible.map(column => <td key={column.key}>{column.key === "actions" ?
        <button onClick={() => setSelected(project.name)}>View</button> : project[column.key]}</td>)}</tr>)}</tbody></table></div>
    <p role="status">{selected && "Selected " + selected}</p></main>;
}
