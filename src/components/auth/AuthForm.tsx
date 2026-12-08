"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "../../lib/supabase/client";
import styles from "./AuthForm.module.css";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const [code,setCode] = useState("");
  const [resendAfter,setResendAfter] = useState(0);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [pending,setPending] = useState(false);
  const [signedIn,setSignedIn] = useState(false);
  const [message,setMessage] = useState("");
  const [error,setError] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if(busy) return; setBusy(true); setMessage(""); setError(false);
    try {
      const client = createClient();
      const result = signup
        ? await client.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/auth/callback"}})
        : await client.auth.signInWithPassword({email,password});
      if(result.error) throw result.error;
      if(result.data.session) {
        setSignedIn(true); setPassword("");
        window.setTimeout(() => window.location.assign("/me"), 800);
      }
      else if(signup) { setPending(true); setPassword(""); setResendAfter(Date.now()+60000); }
      else throw new Error("Unable to start a session.");
    } catch(e) { if(!signup && (e as {code?:string})?.code === "email_not_confirmed") { setPending(true); setPassword(""); setMessage("Verify your email using your code, or request a new one."); } else { setError(true); setMessage(e instanceof Error ? e.message : "Unable to connect. Please try again."); } }
    finally { setBusy(false); }
  }
  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if(busy) return; setBusy(true); setMessage(""); setError(false);
    try {
      const {data,error} = await createClient().auth.verifyOtp({email:email.trim(),token:code,type:"email"});
      if(error) throw error;
      if(!data.session) throw new Error("Email verified. Please sign in.");
      setSignedIn(true); setCode("");
      window.setTimeout(()=>window.location.assign("/me"),800);
    } catch(e) { setError(true); setMessage(e instanceof Error ? e.message : "Verification failed. Please try again."); }
    finally { setBusy(false); }
  }
  async function resend() {
    if(busy) return;
    if(Date.now()<resendAfter) {setError(false);setMessage("Please wait "+Math.ceil((resendAfter-Date.now())/1000)+" seconds before requesting another code.");return;}
    setBusy(true);setMessage("");setError(false);
    try {
      const {error}=await createClient().auth.resend({type:"signup",email:email.trim(),options:{emailRedirectTo:window.location.origin+"/auth/callback"}});
      if(error) throw error;
      setResendAfter(Date.now()+60000);setMessage("A new verification email has been requested. Check your inbox and spam folder.");
    } catch(e) {setError(true);setMessage(e instanceof Error ? e.message : "Unable to resend. Please try again.");}
    finally {setBusy(false);}
  }
  return <main className={styles.scene}>
    <Link className={styles.logo} href="/">ROAMLAB</Link>
    <section className={styles.paper}>
      <p className={styles.kicker}>YOUR ADVENTURE STARTS HERE</p>
      {signedIn ? <div role="status" aria-live="polite">
        <h1>Welcome, Explorer!</h1>
        <p>You are signed in. Opening your personal space…</p>
        <div className={styles.form}><button type="button" onClick={()=>window.location.assign("/me")}>CONTINUE TO ME</button></div>
      </div> : pending ? <div>
        <h1>Verify Your Email</h1>
        <p>Enter the 6-digit code sent to <strong style={{overflowWrap:"anywhere"}}>{email}</strong>.</p>
        <form className={styles.form} onSubmit={verify}>
          <label>Verification code<input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value.replace(/[^0-9]/g,""))}/></label>
          <button disabled={busy} type="submit">{busy?"Please wait…":"VERIFY EMAIL"}</button>
          <button disabled={busy} type="button" onClick={resend}>RESEND CODE</button>
        </form>
        {message && <p role={error?"alert":"status"} className={error?styles.error:styles.message}>{message}</p>}
        <p>Check your spam folder if the email is missing. If your email contains an older confirmation link, you can also use that link.</p>
        <Link href="/login">Go to sign in</Link>
        <Link className={styles.guest} href="/">Continue as a guest</Link>
      </div> : <>
      <h1>{signup ? "Become an Explorer" : "Welcome Back, Explorer"}</h1>
      <p>{signup ? "Create your account and make every adventure your own." : "Sign in to continue your journey."}</p>
      <form onSubmit={submit} className={styles.form}>
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
        <label>Password<input type="password" autoComplete={signup?"new-password":"current-password"} minLength={signup?8:undefined} required value={password} onChange={e=>setPassword(e.target.value)}/></label>
        <button disabled={busy} type="submit">{busy?(signup?"Creating your account…":"Signing in…"):signup?"CREATE ACCOUNT":"SIGN IN"}</button>
      </form>
      {message && <p role={error?"alert":"status"} className={error?styles.error:styles.message}>{message}</p>}
      <p>{signup?"Already an explorer?":"New to RoamLab?"} <Link href={signup?"/login":"/signup"}>{signup?"Sign in":"Create an account"}</Link></p>
      <Link className={styles.guest} href="/">Continue as a guest</Link>
      </>}
    </section>
    <footer>CREATE YOUR OWN ADVENTURE · FROM IMAGINATION TO REALITY</footer>
  </main>;
}
