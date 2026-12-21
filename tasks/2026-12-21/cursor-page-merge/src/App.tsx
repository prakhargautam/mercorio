import { useState } from "react";
import { mergePage, type Project } from "./model";
const first: Project[] = [{ id: "p1", name: "Atlas" }, { id: "p2", name: "Beacon" }];
const next: Project[] = [{ id: "p2", name: "Beacon updated" }, { id: "p3", name: "Cedar" }];
export function App() {
  const [projects, setProjects] = useState(first);
  const [loaded, setLoaded] = useState(false);
  return <main><p className="eyebrow">PROJECTS · PAGINATED LIST</p><h1>Project directory</h1>
    <p>The next API page overlaps the previous page. Retrying it should keep one row per project.</p>
    <section>{projects.map((project, index) => <article key={project.id + ":" + index}><strong>{project.name}</strong><small>{project.id}</small></article>)}</section>
    <button onClick={() => { setProjects(current => mergePage(current, next)); setLoaded(true); }}>{loaded ? "Retry last page" : "Load next page"}</button>
  </main>;
}
