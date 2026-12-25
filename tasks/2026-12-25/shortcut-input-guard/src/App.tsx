import { useEffect, useRef } from "react";
import { canFocusSearch } from "./model";
export function App() {
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "/" && canFocusSearch(event.target as HTMLElement | null)) {
        event.preventDefault(); search.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return <main><p className="eyebrow">WORKSPACE · SEARCH</p><h1>Project workspace</h1>
    <p>Press / to focus search. Typing in the notes field should keep the slash.</p>
    <section><label>Search projects<input ref={search} placeholder="Search projects" /></label>
    <label>Project notes<textarea placeholder="Type a note containing /" /></label></section>
  </main>;
}
