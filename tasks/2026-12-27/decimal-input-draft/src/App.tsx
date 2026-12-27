import { useState } from "react";
import { updateAmountDraft } from "./model";
export function App() {
  const [amount, setAmount] = useState("12.50");
  const [saved, setSaved] = useState("");
  return <main><p className="eyebrow">ORDER SETTINGS · PRICING</p><h1>Edit a service amount</h1>
    <p>Enter a nonnegative amount with up to two decimal places.</p>
    <section><label>Amount<input inputMode="decimal" value={amount}
      onChange={e => setAmount(previous => updateAmountDraft(previous, e.target.value))}
      onBlur={() => { if (amount && amount !== ".") setAmount(Number(amount).toFixed(2)); }} /></label>
      <button onClick={() => setSaved(amount)}>Save amount</button></section>
    <p role="status">{saved ? "Saved " + saved : "No amount saved yet."}</p></main>;
}
