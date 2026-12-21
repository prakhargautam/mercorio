import { useState } from "react";
import { buildPayload, visibleFields, type EventDraft } from "./model";
const labels: Record<keyof EventDraft, string> = { title: "Event title", format: "Format", dialIn: "Dial in number", room: "Room" };
export function App() {
  const [draft, setDraft] = useState<EventDraft>({ title: "Weekly review", format: "remote", dialIn: "555 0100", room: "Studio A" });
  const [payload, setPayload] = useState<string>("Submit to preview the payload.");
  return <main><p className="eyebrow">EVENT SETTINGS</p><h1>Configure an event</h1>
    <p>Switch the format, then preview the submitted fields.</p>
    <form onSubmit={e => { e.preventDefault(); setPayload(JSON.stringify(buildPayload(draft), null, 2)); }}>
      {visibleFields(draft).map(field => <label key={field}>{labels[field]}
        {field === "format" ? <select value={draft.format} onChange={e => setDraft({ ...draft, format: e.target.value as EventDraft["format"] })}>
          <option value="remote">Remote</option><option value="onsite">Onsite</option>
        </select> : <input value={draft[field]} onChange={e => setDraft({ ...draft, [field]: e.target.value })} />}
      </label>)}
      <button>Preview submission</button>
    </form><pre aria-live="polite">{payload}</pre></main>;
}
