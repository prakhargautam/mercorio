import { useLayoutEffect, useRef, useState } from "react";
import { scrollAfterPrepend } from "./model";
type Message = { id: number; text: string };
const initial: Message[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 13, text: "Project update " + (i + 13) + ". Review the latest design notes before the next planning session."
}));
export function App() {
  const [messages, setMessages] = useState(initial);
  const pane = useRef<HTMLDivElement>(null);
  const before = useRef<{ top: number; height: number } | null>(null);
  const loaded = useRef(false);
  useLayoutEffect(() => {
    const element = pane.current;
    if (!element) return;
    if (before.current) {
      element.scrollTop = scrollAfterPrepend(before.current.top, before.current.height, element.scrollHeight);
      before.current = null;
    } else if (!loaded.current) {
      element.scrollTop = element.scrollHeight;
      loaded.current = true;
    }
  }, [messages]);
  function loadOlder() {
    const element = pane.current;
    if (!element || messages[0].id <= 1) return;
    before.current = { top: element.scrollTop, height: element.scrollHeight };
    const older = Array.from({ length: 6 }, (_, i) => {
      const id = messages[0].id - 6 + i;
      return { id, text: "Earlier project discussion " + id + ". Check the notes from the previous review." };
    });
    setMessages(current => [...older, ...current]);
  }
  return <main><p className="eyebrow">TEAM CHAT · PROJECT ROOM</p><h1>Project conversation</h1>
    <p>Scroll upward, then load earlier messages. The visible reading position should stay stable.</p>
    <button onClick={loadOlder} disabled={messages[0].id <= 1}>Load earlier messages</button>
    <div className="chat" ref={pane}>{messages.map(message => <article key={message.id}>
      <strong>Team member {message.id % 3 + 1}</strong><p>{message.text}</p></article>)}</div>
  </main>;
}
