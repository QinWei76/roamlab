"use client";
import { useEffect, useRef } from "react";
export function useDismissMenu<T extends HTMLElement>(dismiss: (element: T) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(dismiss);
  useEffect(() => { callback.current = dismiss; }, [dismiss]);
  useEffect(() => {
    const outside = (event: PointerEvent) => { const el = ref.current; if (el && event.target instanceof Node && !el.contains(event.target)) callback.current(el); };
    const key = (event: KeyboardEvent) => { if (event.key === "Escape" && ref.current) callback.current(ref.current); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", key); };
  }, []);
  return ref;
}
