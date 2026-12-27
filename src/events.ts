import { useEffect, useRef } from "react";
import type { ProjectId } from "@/data/profile";

export type Mood = "idle" | "happy" | "surprised";

type AppEvents = {
  "case:open": ProjectId;
  "bean:ask": string;
  "bean:tour": null;
  "bean:mood": Mood;
  "gift:open": null;
  "playground:run": null;
};

export function emit<K extends keyof AppEvents>(name: K, detail: AppEvents[K]) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function useAppEvent<K extends keyof AppEvents>(name: K, handler: (detail: AppEvents[K]) => void) {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });
  useEffect(() => {
    const fn = (e: Event) => ref.current((e as CustomEvent<AppEvents[K]>).detail);
    window.addEventListener(name, fn);
    return () => window.removeEventListener(name, fn);
  }, [name]);
}
