"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigation, globalMenu } from "../../config/navigation";
import styles from "./RoamShell.module.css";
import { useDismissMenu } from "./useDismissMenu";

export function InteractiveButton({ children, href, onClick, disabled = false }: { children: ReactNode; href?: string; onClick?: () => void; disabled?: boolean }) {
  const router = useRouter();
  const [pressed, setPressed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
  function activate() {
    if (disabled || timer.current !== null) return;
    setPressed(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setPressed(false);
      if (href) router.push(href);
      else onClick?.();
    }, 150);
  }
  return <button type="button" className={styles.button} data-pressed={pressed} disabled={disabled || (!href && !onClick)} onClick={activate}>{children}</button>;
}

export type NavItem = { label: string; href: string };
export function Header({ items = [] }: { items?: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const menuRef = useDismissMenu<HTMLElement>(() => setOpen(false));
  return <header ref={menuRef} className={styles.header}>
    <Link href="/">ROAMLAB</Link>
    <div className={styles.controls}>
      <InteractiveButton href={navigation.me.href}>Me</InteractiveButton>
      <button type="button" className={styles.button} aria-expanded={open} aria-controls="roam-shell-menu" onClick={() => setOpen(v => !v)}>Menu</button>
    </div>
    {open && <nav id="roam-shell-menu" aria-label="Main menu" className={styles.menu}>
      {[...globalMenu, ...items].filter((item, index, all) => all.findIndex(other => other.href === item.href) === index).map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
    </nav>}
  </header>;
}

export function BottomNavigation({ activePath, items }: { activePath?: string; items?: readonly NavItem[] }) {
  const entries = items ?? [navigation.home, navigation.myAdventures, navigation.gearLab, navigation.myStories, navigation.me];
  return <nav aria-label="Bottom navigation" className={styles.bottom}>{entries.map(item => <Link key={item.href} href={item.href} aria-current={activePath === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>;
}

export function PageShell({ children, title, activePath, menuItems, bottomItems }: { children: ReactNode; title: string; activePath?: string; menuItems?: readonly NavItem[]; bottomItems?: readonly NavItem[] }) {
  return <div className={styles.shell}><Header items={menuItems}/><main className={styles.main}><h1>{title}</h1>{children}</main><BottomNavigation activePath={activePath} items={bottomItems}/></div>;
}

export type PageState = "loading" | "empty" | "error" | "auth-required" | "unavailable";
const stateCopy: Record<PageState, string> = { loading:"Loading…", empty:"Nothing here yet.", error:"Something went wrong.", "auth-required":"Sign in is required for this feature.", unavailable:"This feature is not available yet." };
export function PageStatus({ state, message, onRetry }: { state: PageState; message?: string; onRetry?: () => void }) {
  return <section className={styles.status} role={state === "error" ? "alert" : "status"} aria-busy={state === "loading"}><p>{message ?? stateCopy[state]}</p>{state === "error" && onRetry && <InteractiveButton onClick={onRetry}>Try again</InteractiveButton>}</section>;
}

export function Placeholder({ description, backHref }: { description: string; backHref?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  function goBack() {
    // An explicit destination is authoritative (for example, ME pages opened from /me).
    if (backHref) {
      router.push(backHref);
      return;
    }
    const parent = pathname.replace(/\/$/, "").split("/").slice(0, -1).join("/") || "/";
    // Use browser history only when no explicit destination was supplied.
    const nav = (window as unknown as { navigation?: { currentEntry?: { index: number }; entries: () => { index: number; url?: string }[] } }).navigation;
    if (nav?.currentEntry) {
      const previous = nav.entries().find(entry => entry.index === nav.currentEntry!.index - 1);
      if (previous?.url && new URL(previous.url).origin === window.location.origin) {
        router.back();
        return;
      }
    } else if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
      router.back();
      return;
    }
    router.push(parent);
  }
  return <section className={styles.status}><p className={styles.eyebrow}>COMING SOON</p><p>{description}</p><InteractiveButton onClick={goBack}>Go back</InteractiveButton></section>;
}
