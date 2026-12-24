import { Field } from "./Field";
export function App() {
  return <main><p className="eyebrow">DESIGN SYSTEM · FORM FIELDS</p><h1>Workspace details</h1>
    <p>Each field should have its own label and description.</p>
    <section><Field label="Workspace name" hint="Shown in the workspace list." />
    <Field label="Project name" hint="Shown on project cards." /></section></main>;
}
