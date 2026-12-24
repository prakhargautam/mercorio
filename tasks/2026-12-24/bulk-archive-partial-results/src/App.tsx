import { useState } from "react";
import { reconcileArchive, type Project, type ArchiveResult } from "./model";
const initial: Project[] = [{ id: "p1", name: "Atlas" }, { id: "p2", name: "Beacon" }, { id: "p3", name: "Cedar" }];
export function App() {
  const [projects, setProjects] = useState(initial);
  const [selected, setSelected] = useState<string[]>([]);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");
  function archive() {
    const results: ArchiveResult[] = selected.map(id => ({ id, status: id === "p2" && attempt === 0 ? "failed" : "archived" }));
    const next = reconcileArchive(projects, selected, results);
    setProjects(next.projects); setSelected(next.selectedIds); setAttempt(value => value + 1);
    setMessage(results.some(result => result.status === "failed") ? "One archive request failed. Retry the remaining selection." : "Selected projects archived.");
  }
  return <main><p className="eyebrow">PROJECTS · BULK ACTIONS</p><h1>Archive projects</h1>
    <p>Select projects and archive them. Beacon fails on the first attempt.</p>
    <section>{projects.map(project => <label key={project.id}>
      <input type="checkbox" checked={selected.includes(project.id)} onChange={() => setSelected(ids => ids.includes(project.id) ? ids.filter(id => id !== project.id) : [...ids, project.id])} />
      {project.name}</label>)}</section>
    <button disabled={!selected.length} onClick={archive}>Archive selected</button>
    <p role="status">{message}</p></main>;
}
