"use client";
import { useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { InteractiveButton } from "../shared/RoamShell";
type Profile={display_name:string;bio:string|null;country:string|null;timezone:string|null};
export default function ProfileForm({profile,email,joined,userId}:{profile:Profile;email:string;joined:string;userId:string}){
 const [values,setValues]=useState({display_name:profile.display_name,bio:profile.bio??"",country:profile.country??"",timezone:profile.timezone??""});
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [failed,setFailed]=useState(false);
 async function save(){
 if(busy)return;
 if(!values.display_name.trim()){setFailed(true);setMessage("Please enter a display name.");return;}
 setBusy(true);setMessage("");setFailed(false);
 try{
 const client=createClient();
 const {data,error}=await client.from("profiles").update({...values,display_name:values.display_name.trim()}).eq("id",userId).select("id").single();
 if(error||!data)throw error??new Error("Profile not found.");
 setMessage("Profile saved successfully.");
 }catch{setFailed(true);setMessage("Unable to save your profile. Please try again.");}finally{setBusy(false);}
 }
 const fieldStyle={width:"100%",boxSizing:"border-box" as const,padding:12,border:"1px solid #a87950",borderRadius:6,background:"#30271f",color:"#f5e8d3",font:"inherit"};
 return <section style={{maxWidth:620,display:"grid",gap:18,margin:"24px 0"}}>
 <label>Display Name<input style={fieldStyle} maxLength={80} value={values.display_name} disabled={busy} onChange={e=>{setValues(v=>({...v,display_name:e.target.value}));setMessage("");}}/></label>
 <label>Email<input style={fieldStyle} value={email} readOnly/></label>
 <label>Bio<textarea style={fieldStyle} rows={4} maxLength={500} disabled={busy} value={values.bio} onChange={e=>{setValues(v=>({...v,bio:e.target.value}));setMessage("");}}/></label>
 <label>Country / Region<input style={fieldStyle} maxLength={100} disabled={busy} value={values.country} onChange={e=>{setValues(v=>({...v,country:e.target.value}));setMessage("");}}/></label>
 <label>Timezone<input style={fieldStyle} maxLength={100} placeholder="e.g. Asia/Singapore" disabled={busy} value={values.timezone} onChange={e=>{setValues(v=>({...v,timezone:e.target.value}));setMessage("");}}/></label>
 <label>Member Since<input style={fieldStyle} value={joined} readOnly/></label>
 <InteractiveButton onClick={save} disabled={busy}>{busy?"Saving…":"Save Profile"}</InteractiveButton>
 {message&&<p role={failed?"alert":"status"}>{message}</p>}
 <InteractiveButton onClick={()=>window.location.assign("/me")}>Go back</InteractiveButton>
 </section>;
}
