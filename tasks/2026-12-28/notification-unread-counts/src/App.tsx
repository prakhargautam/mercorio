import { useState } from "react";
import { markRead, type Inbox } from "./model";
const initial: Inbox = { unreadTotal: 8, page: [
  { id: "n1", text: "Atlas was updated", read: false },
  { id: "n2", text: "Beacon is ready for review", read: false },
  { id: "n3", text: "Cedar was assigned", read: true }
] };
export function App() {
  const [inbox, setInbox] = useState(initial);
  return <main><p className="eyebrow">WORKSPACE · INBOX</p><h1>Notifications <span className="badge">{inbox.unreadTotal}</span></h1>
    <p>The badge includes unread notifications on other pages. Mark one visible item as read.</p>
    <section>{inbox.page.map(notice => <article key={notice.id}><div><strong>{notice.text}</strong><p>{notice.read ? "Read" : "Unread"}</p></div>
      <button disabled={notice.read} onClick={() => setInbox(current => markRead(current, notice.id))}>Mark read</button></article>)}</section>
  </main>;
}
