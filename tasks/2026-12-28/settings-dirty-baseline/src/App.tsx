import { useState } from "react";
import { isDirty, type Settings } from "./model";
const initial: Settings = { digest: true, frequency: "weekly" };
export function App() {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [message, setMessage] = useState("");
  const dirty = isDirty(draft, saved);
  return <main><p className="eyebrow">WORKSPACE · PREFERENCES</p><h1>Notification settings</h1>
    <p>Change a setting, then change it back. Save should become unavailable again.</p>
    <section><label><input type="checkbox" checked={draft.digest} onChange={e => setDraft({ ...draft, digest: e.target.checked })} /> Email digest</label>
      <label>Frequency<select value={draft.frequency} onChange={e => setDraft({ ...draft, frequency: e.target.value as Settings["frequency"] })}>
        <option value="daily">Daily</option><option value="weekly">Weekly</option></select></label>
      <div><button disabled={!dirty} onClick={() => { setSaved(draft); setMessage("Settings saved."); }}>Save settings</button></div>
    </section><p role="status">{message}</p></main>;
}
