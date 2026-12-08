"use client";
import { useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { InteractiveButton } from "../shared/RoamShell";
export default function AccountStatus({email}:{email:string}) {
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function signOut(){
    if(busy)return;
    setBusy(true);setError("");
    try {
      const {error}=await createClient().auth.signOut({scope:"local"});
      if(error)throw error;
      window.location.replace("/");
    } catch(e){setError(e instanceof Error?e.message:"Unable to sign out. Try again.");setBusy(false);}
  }
  return <section style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12,margin:"16px 0 24px"}}>
    <span style={{overflowWrap:"anywhere"}}>Signed in as {email}</span>
    <InteractiveButton disabled={busy} onClick={signOut}>{busy?"Signing out…":"Sign Out"}</InteractiveButton>
    {error&&<p role="alert">{error}</p>}
  </section>;
}
