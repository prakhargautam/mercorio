export function Field({ label, hint }: { label: string; hint: string }) {
  // Intentional bug: repeated fields share the same input and hint IDs.
  const inputId = "field-input";
  const hintId = "field-hint";
  return <div className="field"><label htmlFor={inputId}>{label}</label>
    <input id={inputId} aria-describedby={hintId} />
    <small id={hintId}>{hint}</small></div>;
}
