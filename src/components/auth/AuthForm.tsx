"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import styles from "./AuthForm.module.css";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [error,setError] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage(""); setError(false);
    try {
      const client = createClient();
      const result = signup
        ? await client.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/auth/callback"}})
        : await client.auth.signInWithPassword({email,password});
      if(result.error) throw result.error;
      if(result.data.session) { router.replace("/me"); router.refresh(); }
      else if(signup) setMessage("Check your email for a confirmation link to activate your account.");
      else throw new Error("Unable to start a session.");
    } catch(e) { setError(true); setMessage(e instanceof Error ? e.message : "Unable to connect. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className={styles.scene}>
    <Link className={styles.logo} href="/">ROAMLAB</Link>
    <section className={styles.paper}>
      <p className={styles.kicker}>YOUR ADVENTURE STARTS HERE</p>
      <h1>{signup ? "Become an Explorer" : "Welcome Back, Explorer"}</h1>
      <p>{signup ? "Create your account and make every adventure your own." : "Sign in to continue your journey."}</p>
      <form onSubmit={submit} className={styles.form}>
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
        <label>Password<input type="password" autoComplete={signup?"new-password":"current-password"} minLength={signup?8:undefined} required value={password} onChange={e=>setPassword(e.target.value)}/></label>
        <button disabled={busy} type="submit">{busy?"Please wait…":signup?"CREATE ACCOUNT":"SIGN IN"}</button>
      </form>
      {message && <p role={error?"alert":"status"} className={error?styles.error:styles.message}>{message}</p>}
      <p>{signup?"Already an explorer?":"New to RoamLab?"} <Link href={signup?"/login":"/signup"}>{signup?"Sign in":"Create an account"}</Link></p>
      <Link className={styles.guest} href="/">Continue as a guest</Link>
    </section>
    <footer>CREATE YOUR OWN ADVENTURE · FROM IMAGINATION TO REALITY</footer>
  </main>;
}
