import { useState } from "react";
import { mergeRestoredDraft, type ContactDraft } from "./model";
export function App(){
 const [values,setValues]=useState<ContactDraft>({name:"",email:""}); const [dirty,setDirty]=useState<Partial<Record<keyof ContactDraft,boolean>>>({}); const [status,setStatus]=useState("Saved draft has not loaded.");
 function restore(){ const restored={name:"Saved profile name",email:"saved@example.test"}; setTimeout(()=>{setValues(v=>mergeRestoredDraft(v,restored,dirty));setStatus("Draft restored.");},700); }
 function change(field:keyof ContactDraft,value:string){setValues(v=>({...v,[field]:value}));setDirty(d=>({...d,[field]:true}));}
 return <main><p className="eyebrow">ACCOUNT · CONTACT</p><h1>Contact details</h1><p>Restore a saved draft, then try editing before it finishes loading.</p><button onClick={restore}>Restore saved draft</button><form><label>Name<input value={values.name} onChange={e=>change("name",e.target.value)}/></label><label>Email<input value={values.email} onChange={e=>change("email",e.target.value)}/></label></form><output>{status}</output></main>
}
