import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import photo from "@/assets/gokul.webp";
import { emit } from "@/events";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { RequestPlayground } from "./RequestPlayground";
import { prefersReducedMotion, scrollToId, useCopy } from "./ui";

const NAME = "Gokul B.";
const PERSONAS = ["a debugger.", "a Java person.", "an API builder.", "always learning.", "your next hire."];

/** The name rolls away to show another side of him. */
function NameRoll() {
  const [rolled, setRolled] = useState(false);
  const [persona, setPersona] = useState(0);
  const [width, setWidth] = useState<number>();
  const nameRef = useRef<HTMLSpanElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = rolled ? altRef.current : nameRef.current;
      if (el) setWidth(el.offsetWidth + 4);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [rolled, persona]);

  useEffect(() => {
    if (!rolled) return;
    const t = window.setInterval(() => setPersona((p) => (p + 1) % PERSONAS.length), 1700);
    return () => window.clearInterval(t);
  }, [rolled]);

  return (
    <button
      type="button"
      onPointerEnter={(e) => e.pointerType === "mouse" && setRolled(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setRolled(false)}
      onClick={() => (rolled ? setPersona((p) => (p + 1) % PERSONAS.length) : setRolled(true))}
      onBlur={() => setRolled(false)}
      aria-label="Gokul B. Press to see other sides of him."
      className="relative -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] text-left align-bottom font-semibold text-ink transition-[width] duration-500"
      style={{ width }}
    >
      <span ref={nameRef} className="inline-flex w-max whitespace-pre" aria-hidden>
        {NAME.split("").map((c, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-500"
            style={{ transform: rolled ? "translateY(-130%)" : "none", transitionDelay: `${i * 18}ms` }}
          >
            {c}
          </span>
        ))}
      </span>
      {rolled && (
        <span
          key={persona}
          ref={altRef}
          aria-hidden
          className="serif absolute top-0 left-0 inline-flex w-max whitespace-pre text-accent"
        >
          {PERSONAS[persona].split("").map((c, i) => (
            <span key={i} className="roll-in inline-block" style={{ animationDelay: `${i * 20}ms` }}>
              {c}
            </span>
          ))}
        </span>
      )}
      {/* a dotted rule says "touch me" without words */}
      <span
        aria-hidden
        className={cn(
          "absolute right-2 bottom-[0.15em] left-0.5 h-[3px] bg-[radial-gradient(circle,var(--color-accent)_1.2px,transparent_1.7px)] bg-[length:8px_3px] opacity-60 transition-opacity",
          rolled && "opacity-0",
        )}
      />
    </button>
  );
}

const SQUASH_LINES = ["Bug fixed ✓", "Another one. Fixed ✓", "He writes tests for these.", "Debugging: listed skill ✓"];

function Bug() {
  const [state, setState] = useState<"walking" | "squashed" | "gone">("walking");
  const [count, setCount] = useState(0);
  const [at, setAt] = useState(0);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state === "walking") return;
    const t = window.setTimeout(() => setState(state === "squashed" ? "gone" : "walking"), state === "squashed" ? 1500 : 4500);
    return () => window.clearTimeout(t);
  }, [state]);

  const squash = () => {
    if (state !== "walking") return;
    setAt(ref.current?.offsetLeft ?? 0);
    setCount((c) => c + 1);
    setState("squashed");
    emit("bean:mood", "surprised");
  };

  if (state === "gone") return null;

  return (
    <span className="pointer-events-none absolute -top-[23px] right-0 left-0 z-10 hidden h-6 sm:block">
      {state === "walking" ? (
        <button
          ref={ref}
          type="button"
          onClick={squash}
          aria-label="Squash the bug"
          title="A bug! Click to fix it"
          className="bug-walk pointer-events-auto absolute top-0 h-6 w-[34px] cursor-crosshair hover:[animation-play-state:paused]"
        >
          <svg viewBox="0 0 34 24" className="h-6 w-[34px]" aria-hidden>
            <g className="bug-legs" stroke="#16181d" strokeWidth="1.8" strokeLinecap="round">
              <path d="M10 17 7 23M16 18v5M22 17l3 6" />
            </g>
            <ellipse cx="15" cy="13" rx="11" ry="8" fill="#e2611a" />
            <path d="M15 5v16" stroke="#16181d" strokeWidth="1.2" />
            <circle cx="11" cy="10" r="1.8" fill="#16181d" />
            <circle cx="11" cy="16" r="1.5" fill="#16181d" />
            <circle cx="27" cy="12" r="5" fill="#16181d" />
            <circle cx="28.5" cy="10.5" r="1.3" fill="#fff" />
            <path d="M28 8c1-4 3-5 5-5M30 10c1-1 2-1 4-1" stroke="#16181d" strokeWidth="1.2" fill="none" />
          </svg>
        </button>
      ) : (
        <span className="absolute top-0" style={{ left: at }}>
          <span className="pop-in absolute bottom-1 left-1/2 w-max -translate-x-1/2 rounded-lg bg-night px-2.5 py-1.5 font-mono text-[11px] leading-none font-normal tracking-normal text-white">
            {SQUASH_LINES[Math.min(count - 1, SQUASH_LINES.length - 1)]}
          </span>
        </span>
      )}
    </span>
  );
}

/** DevTools "inspect element", with the real measured size. */
function Inspected({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span ref={ref} className="relative inline-block px-[0.06em] whitespace-nowrap text-ink">
      <span aria-hidden className="pointer-events-none absolute -inset-x-2.5 -inset-y-0.5 border border-dashed border-java/60 bg-java/[0.07]" />
      <span aria-hidden className="pointer-events-none absolute inset-y-[0.07em] inset-x-0 bg-accent/10 ring-[1.5px] ring-accent" />
      <span className="relative">{children}</span>
      <Bug />
      <span
        aria-hidden
        className="absolute top-full -right-2.5 z-10 -mt-2 rounded-md bg-night px-2 py-1 font-mono text-[10.5px] leading-none font-normal tracking-normal whitespace-nowrap text-white/60 tabular-nums"
      >
        <span className="text-[#e58bf0]">span</span>
        <span className="text-[#8ab4ff]">.stack</span> {size.w} × {size.h}
      </span>
    </span>
  );
}

const LOG = [
  { hash: "9e41c0a", year: "2019", msg: "start: secondary school, Thanjavur", at: 0 },
  { hash: "4b7d2f1", year: "2021", msg: "higher secondary, St. Antony's", at: 17 },
  { hash: "a3f9c1e", year: "2022", msg: "init: B.Sc. Computer Science", at: 33 },
  { hash: "c08e5b7", year: "2024", msg: "certify: NASSCOM app developer, level 5", at: 50 },
  { hash: "7d1a9f3", year: "2025", msg: "merge: graduated, CGPA 7.5", at: 64 },
  { hash: "e5c2b84", year: "2025", msg: "feat: real estate management system", at: 76 },
  { hash: "1fa6d02", year: "2026", msg: "certify: Java full stack, Login360", at: 88 },
  { hash: "HEAD", year: "now", msg: "open to work", at: 100 },
];

function GitLog() {
  return (
    <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-24 sm:px-8 lg:px-12 min-[1120px]:pb-7">
      <div className="relative mx-1 h-8">
        <span aria-hidden className="absolute top-1/2 right-0 left-0 h-px bg-ink/50" />
        {LOG.map((c) => (
          <button
            key={c.hash}
            type="button"
            onClick={() => scrollToId("path")}
            aria-label={`${c.year}: ${c.msg}`}
            className="group absolute top-0 grid h-8 w-7 -translate-x-1/2 place-items-center"
            style={{ left: `${c.at}%` }}
          >
            <span
              className={cn(
                "size-[9px] rounded-full border-[1.5px] border-ink bg-paper transition group-hover:scale-150 group-hover:border-accent group-hover:bg-accent group-focus-visible:bg-accent",
                c.hash === "HEAD" && "live-dot border-leaf bg-leaf",
              )}
            />
            <span
              className={cn(
                "pointer-events-none absolute bottom-full mb-1 w-max max-w-[200px] rounded-lg sm:max-w-[240px] bg-night px-3 py-2 text-left font-mono text-[11px] leading-snug text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100",
                c.at < 20 ? "left-0" : c.at > 60 ? "right-0" : "left-1/2 -translate-x-1/2",
              )}
            >
              <span className="text-mark">{c.hash}</span> · {c.year}
              <br />
              {c.msg}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 font-mono text-[11.5px] text-muted">
        <p className="flex items-center gap-2.5">
          <span className="live-dot" /> git log
        </p>
        <p className="hidden md:block">Hover a commit to read it, click to see the whole path</p>
        <p>HEAD → open-to-work</p>
      </div>
    </div>
  );
}

function Sky() {
  const still = prefersReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="dotgrid absolute inset-0 opacity-50 [mask-image:radial-gradient(55%_55%_at_74%_45%,#000,transparent)]" />
      <svg className="absolute top-0 left-1/2 h-[900px] w-[1600px] -translate-x-1/2" viewBox="0 0 1600 900" fill="none">
        {[
          [240, 140],
          [520, 330],
          [760, 560],
        ].map(([rx, ry], i) => (
          <g key={rx}>
            <path id={`orbit-${i}`} d={`M ${800 - rx} 0 A ${rx} ${ry} 0 0 0 ${800 + rx} 0`} stroke="rgb(31 79 216 / 0.1)" />
            {!still && (
              <circle r="3" fill={i === 1 ? "#e2611a" : "#1f4fd8"} opacity="0.45">
                <animateMotion dur={`${9 + i * 4}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#orbit-${i}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Hero() {
  const [copied, copy] = useCopy(profile.email);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_-12%,#ffffff_0%,#f3f5f8_52%,#e9ecf1_100%)]"
    >
      <Sky />
      <div className="mx-auto grid w-full max-w-[1240px] flex-1 grid-cols-1 items-center gap-14 px-5 pt-24 pb-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:px-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,470px)]">
        <div>
          <button
            type="button"
            onClick={copy}
            title="Copy email address"
            className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[13px] font-medium shadow-[0_0_0_1px_rgb(22_24_29/0.09),0_6px_14px_-8px_rgb(22_24_29/0.3)] transition hover:shadow-[0_0_0_1px_var(--color-accent),0_6px_14px_-8px_rgb(31_79_216/0.5)]"
          >
            <img src={photo} alt="" className="size-7 rounded-full object-cover object-top" />
            <span className="live-dot" />
            {copied ? "Email copied ✓" : `Open to work · ${profile.city}`}
          </button>
          <span aria-hidden className="ml-6 block h-6 w-px border-l border-dashed border-[#b9c0cc]" />

          <h1 className="text-[clamp(36px,11vw,58px)] leading-[1.08] font-medium tracking-[-0.045em] text-ink2 lg:text-[clamp(48px,5vw,76px)]">
            <span className="relative block">
              <span aria-hidden className="absolute top-[0.2em] -left-1 h-px w-[4em] max-w-full bg-[#38c4e0]/60" />
              <span aria-hidden className="absolute top-[0.92em] -left-1 h-px w-[4em] max-w-full bg-[#38c4e0]/60" />
              <NameRoll />
            </span>
            <span className="block">
              builds <Inspected>full-stack</Inspected>
            </span>
            <span className="block">
              apps that{" "}
              <span className="serif mark in text-[1.14em] text-ink">
                work
                <button
                  type="button"
                  onClick={() => emit("playground:run", null)}
                  aria-label="Run the sample request"
                  title="Run it"
                  className="text-accent transition hover:scale-150"
                >
                  .
                </button>
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-[33em] text-[17px] leading-relaxed text-balance text-ink2 lg:text-lg">
            From the button you click in React to the row it changes in PostgreSQL, I build the whole trip, with Spring
            Boot in the middle and JWT at the door.
          </p>

          <div aria-hidden className="relative h-8">
            <span className="absolute inset-y-0 left-0 w-6 border-y border-leaf/60 bg-leaf/10">
              <span className="absolute inset-y-0 left-1/2 w-px bg-leaf/60" />
            </span>
            <span className="absolute top-1/2 left-9 -translate-y-1/2 font-mono text-[11px] text-leaf">gap: 32px</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => emit("bean:tour", null)}
              className="group flex h-13 items-center gap-3 rounded-full bg-accent pr-5 pl-3 font-semibold text-white shadow-[0_8px_20px_-8px_rgb(31_79_216/0.7)] transition hover:bg-accent-deep active:scale-[0.98]"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white/20 transition group-hover:scale-110">
                <Icon name="play" className="ml-0.5 size-3" />
              </span>
              Take the tour
              <span className="border-l border-white/30 pl-3 font-mono text-xs font-normal opacity-90">1:00</span>
            </button>
            <button type="button" onClick={() => scrollToId("work")} className="group flex items-center gap-1.5 py-2 font-semibold text-accent">
              or go straight to the work
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        <RequestPlayground />
      </div>
      <GitLog />
    </section>
  );
}
