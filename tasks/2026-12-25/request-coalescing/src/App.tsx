import { useState } from "react";
import { createRequestLoader } from "./model";
export function App() {
  const [calls, setCalls] = useState(0);
  const [result, setResult] = useState("No request yet.");
  async function loadWidgets() {
    let count = 0;
    const load = createRequestLoader(async (key: string) => {
      count += 1; setCalls(count);
      await new Promise(resolve => setTimeout(resolve, 500));
      return { id: key, name: "Atlas" };
    });
    const [summary, activity] = await Promise.all([load("p1"), load("p1")]);
    setResult(summary.name + " summary and " + activity.name + " activity loaded.");
  }
  return <main><p className="eyebrow">PROJECT VIEW · DATA LOADING</p><h1>Project overview</h1>
    <p>Two widgets request the same project at the same time.</p>
    <button onClick={loadWidgets}>Load both widgets</button>
    <section><strong>API calls: {calls}</strong><p role="status">{result}</p></section>
  </main>;
}
