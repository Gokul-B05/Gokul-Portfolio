import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export const SECTION_IDS = ["top", "work", "about", "stack", "values", "path", "contact"];

export function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };
  return [copied, copy] as const;
}

export function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      let current = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return active;
}

export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // also reveal anything already scrolled past (deep links, fast jumps)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);
  return [ref, inView] as const;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", inView && "in", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Mark({ children, className }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  return (
    <span ref={ref} className={cn("mark", inView && "in", className)}>
      {children}
    </span>
  );
}

export function SectionHead({
  id,
  label,
  title,
  accent,
  sub,
}: {
  id: string;
  label: string;
  title: string;
  accent: string;
  sub: ReactNode;
}) {
  return (
    <div className="mb-10 grid grid-cols-1 items-end gap-x-12 gap-y-5 md:mb-14 md:grid-cols-[7fr_5fr]">
      <Reveal>
        <p className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-widest text-muted uppercase">
          <span className="h-px w-4 bg-current opacity-70" />
          {label}
        </p>
        <h2
          id={`${id}-h`}
          className="text-[clamp(40px,5vw,68px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance"
        >
          {title} <span className="serif text-[1.08em]">{accent}</span>
        </h2>
      </Reveal>
      <Reveal delay={90}>
        <p className="max-w-md text-[17px] leading-relaxed text-pretty text-ink2">{sub}</p>
      </Reveal>
    </div>
  );
}
