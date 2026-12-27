import { useEffect, useRef, useState, type FormEvent } from "react";
import { links, profile } from "@/data/profile";
import { emit, useAppEvent, type Mood } from "@/events";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { scrollToId, useActiveSection } from "./ui";

type Mode = "idle" | "peek" | "tour" | "chat";
type Go = { label: string; run: () => void };
type Msg = { from: "bean" | "you"; text: string; go?: Go };

const TOUR = [
  { id: "top", label: "Intro", say: "Meet Gokul, a Java full stack developer from Chennai. He's open to work, so stick around." },
  { id: "work", label: "Work", say: "Start with his biggest build: a real estate platform with 33 REST endpoints, JWT security and a live demo." },
  { id: "about", label: "About", say: "The human behind it. A computer science grad who likes clean design as much as solid engineering." },
  { id: "stack", label: "Stack", say: "His stack, top to bottom: React up front, Spring Boot in the middle, PostgreSQL underneath." },
  { id: "values", label: "How I work", say: "What he cares about: working software, readable code, clear docs and honest tech lists. Press the buttons." },
  { id: "path", label: "Path", say: "From school in Thanjavur to Java full stack training in Chennai." },
  { id: "contact", label: "Contact", say: "That's the tour. If you're hiring, his inbox is open." },
];

const goTo = (id: string, label: string): Go => ({ label, run: () => scrollToId(id) });
const openLink = (url: string, label: string): Go => ({ label, run: () => window.open(url, "_blank", "noopener,noreferrer") });
const openCase = (id: "estate" | "fashion" | "grades" | "folio"): Go => ({ label: "Open the case file", run: () => emit("case:open", id) });

// Bean is scripted: the first highest-scoring entry wins.
const ANSWERS: { keys: string[]; text: string; go?: Go }[] = [
  { keys: ["fashion", "commerce", "ecommerce", "shop"], text: "Fashion E-Commerce is a responsive storefront frontend built with HTML5, Bootstrap and CSS3.", go: openCase("fashion") },
  { keys: ["grade", "grades", "student"], text: "The Student Grade System is a Java and MySQL app with full CRUD on student records, built on OOP principles.", go: openCase("grades") },
  { keys: ["portfolio website", "portfolio"], text: "His first portfolio was built from scratch with HTML, CSS and JavaScript, with a few 3D touches.", go: openCase("folio") },
  { keys: ["best", "project", "projects", "real estate", "estate", "built", "build", "work"], text: "His strongest piece is the Real Estate Management System: listings, visit booking and sales. 33 REST endpoints, JWT roles, Docker, CI and a live demo.", go: openCase("estate") },
  { keys: ["demo", "live"], text: "The real estate demo is live. It sleeps on free hosting, so give the first load about a minute and press retry if you need to.", go: openLink(links.estateLive, "Open the demo") },
  { keys: ["skill", "skills", "stack", "tech", "technologies", "java", "spring", "react", "database", "know"], text: "React in front, Java and Spring Boot in the middle, PostgreSQL and MySQL underneath. Git, GitHub, Docker and Postman around it.", go: goTo("stack", "See the stack") },
  { keys: ["open to work", "hire", "hiring", "open", "available", "job", "role", "looking", "fresher"], text: "Yes. He's looking for Java Full Stack Developer and Software Developer roles, and he's based in Chennai.", go: goTo("contact", "Say hello") },
  { keys: ["experience", "intern", "internship", "years"], text: "He's early in his career: his experience comes from training and hands-on projects. The real estate system is the best proof.", go: openCase("estate") },
  { keys: ["contact", "email", "reach", "mail", "phone", "call", "linkedin"], text: `Email ${profile.email}. He's also on LinkedIn and GitHub.`, go: goTo("contact", "Contact options") },
  { keys: ["education", "study", "studied", "college", "degree", "cgpa", "school", "certificate", "certification", "certifications"], text: "B.Sc. Computer Science from Rajah Serfoji Government College, Thanjavur (CGPA 7.5/10). Then certified in Java Full Stack Development at Login360, Chennai, plus NASSCOM NSQF Level 5.", go: goTo("path", "See the path") },
  { keys: ["resume", "cv"], text: "Here's his resume as a one-page PDF.", go: openLink(profile.resume, "Open resume") },
  { keys: ["github", "code", "repo"], text: "His repositories are public on GitHub.", go: openLink(profile.github, "Open GitHub") },
  { keys: ["where", "location", "city", "based", "live in"], text: "He's based in Chennai, Tamil Nadu. He went to school and college in Thanjavur." },
  { keys: ["salary", "ctc", "pay", "notice"], text: "That one's for you and him to talk about. I can take you to his inbox.", go: goTo("contact", "Say hello") },
  { keys: ["joke", "funny", "laugh"], text: "Why do Java developers wear glasses? Because they don't C#." },
  { keys: ["who are you", "bean", "your name", "bot", "ai"], text: "I'm Bean: part coffee, part Spring bean. I'm scripted, and I only know what's on this page." },
  { keys: ["hi", "hello", "hey", "vanakkam"], text: "Vanakkam! Ask me about his projects, his stack or how to reach him." },
  { keys: ["thanks", "thank you", "nice", "cool", "great"], text: "Anytime. Tell him you liked it, he'll appreciate that." },
];

const QUESTIONS = ["Show me his best project", "What's his stack?", "Is he open to work?", "Education?", "Tell me a joke"];

function answer(question: string): Msg {
  const q = question.toLowerCase();
  let best: (typeof ANSWERS)[number] | undefined;
  let score = 0;
  for (const entry of ANSWERS) {
    // longer matches are more specific, so they weigh more
    const s = entry.keys.reduce((sum, k) => sum + (new RegExp(`\\b${k}\\b`).test(q) ? k.length : 0), 0);
    if (s > score) {
      best = entry;
      score = s;
    }
  }
  return best
    ? { from: "bean", text: best.text, go: best.go }
    : { from: "bean", text: "I only know what's on this page. Try asking about his projects, stack, education or how to reach him." };
}

function Eyes({ mood }: { mood: Mood }) {
  const root = useRef<HTMLSpanElement>(null);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, d / 160) * 3.5;
      el.style.setProperty("--px", `${(dx / d) * reach}px`);
      el.style.setProperty("--py", `${(dy / d) * reach}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        t = window.setTimeout(() => {
          setBlink(false);
          loop();
        }, 130);
      }, 2200 + Math.random() * 3000);
    };
    loop();
    return () => window.clearTimeout(t);
  }, []);

  return (
    <span ref={root} className="flex items-center justify-center gap-1.5" aria-hidden>
      {[0, 1].map((i) => (
        <span
          key={i}
          className={cn(
            "relative block w-4 overflow-hidden transition-all duration-150",
            mood === "happy" ? "h-2 rounded-t-full border-t-[3px] border-white" : "rounded-full bg-white",
            mood === "surprised" ? "h-[22px]" : mood !== "happy" && "h-[19px]",
            blink && mood !== "happy" && "!h-[2px]",
          )}
        >
          {mood !== "happy" && (
            <span
              className={cn("absolute rounded-full bg-night", mood === "surprised" ? "top-2 left-[5.5px] size-[5px]" : "top-[5px] left-1 size-2")}
              style={{ transform: "translate(var(--px, 0px), var(--py, 0px))" }}
            />
          )}
        </span>
      ))}
    </span>
  );
}

function ProgressRing() {
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ring.current?.style.setProperty("stroke-dashoffset", String(66 - 66 * Math.min(1, window.scrollY / Math.max(1, max))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <svg viewBox="0 0 28 28" className="mr-1 size-7 shrink-0" aria-hidden>
      <circle cx="14" cy="14" r="10.5" fill="none" stroke="#2e2e33" strokeWidth="3" />
      <circle ref={ring} cx="14" cy="14" r="10.5" fill="none" stroke="#ffe17a" strokeWidth="3" strokeLinecap="round" strokeDasharray="66" strokeDashoffset="66" transform="rotate(-90 14 14)" />
    </svg>
  );
}

const pill = "flex h-10 items-center justify-center gap-2 rounded-full px-4 text-[13.5px] font-semibold transition active:scale-95";
const white = cn(pill, "bg-white text-night hover:bg-mark");
const blue = cn(pill, "bg-accent text-white hover:bg-accent-deep");
const dark = cn(pill, "bg-white/10 text-white hover:bg-white/20");

export function Bean() {
  const [mode, setMode] = useState<Mode>("idle");
  const [mood, setMood] = useState<Mood>("idle");
  const [greeting, setGreeting] = useState(true);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const [paused, setPaused] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "bean", text: "Vanakkam! I'm Bean, Gokul's guide. What would you like to know?" }]);
  const [thinking, setThinking] = useState(false);
  const [input, setInput] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const leave = useRef<number>(0);
  const moodTimer = useRef<number>(0);
  const active = useActiveSection();
  const section = TOUR.find((t) => t.id === active) ?? TOUR[0];
  const line = TOUR[step].say;
  const done = typed >= line.length;
  const lastStep = step === TOUR.length - 1;

  const react = (next: Mood) => {
    window.clearTimeout(moodTimer.current);
    setMood(next);
    moodTimer.current = window.setTimeout(() => setMood("idle"), 1400);
  };

  const ask = (question: string) => {
    setMode("chat");
    setMessages((m) => [...m, { from: "you", text: question }]);
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      setMessages((m) => [...m, answer(question)]);
      react("happy");
    }, 500);
  };

  const startTour = () => {
    setStep(0);
    setTyped(0);
    setPaused(false);
    setMode("tour");
    scrollToId(TOUR[0].id);
  };

  const goStep = (next: number) => {
    setStep(next);
    setTyped(0);
    scrollToId(TOUR[next].id);
  };

  useAppEvent("bean:mood", react);
  useAppEvent("bean:ask", ask);
  useAppEvent("bean:tour", startTour);
  useAppEvent("case:open", () => setMode("idle"));

  useEffect(() => {
    const t = window.setTimeout(() => setGreeting(false), 5000);
    return () => window.clearTimeout(t);
  }, []);

  // the tour types each line, waits, then moves on
  useEffect(() => {
    if (mode !== "tour" || paused) return;
    if (!done) {
      const t = window.setTimeout(() => setTyped((n) => n + 2), 34);
      return () => window.clearTimeout(t);
    }
    if (!lastStep) {
      const t = window.setTimeout(() => goStep(step + 1), 4200);
      return () => window.clearTimeout(t);
    }
  }, [mode, paused, done, typed, step, lastStep]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMode("idle");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    ask(input.trim());
    setInput("");
  };

  const toggle = () => setMode((m) => (m === "idle" ? "peek" : m === "peek" ? "chat" : "idle"));

  const title = mode === "tour" ? TOUR[step].label : mode !== "idle" ? "Bean" : greeting ? "Hi, I'm Bean" : section.label;

  return (
    <div
      role="region"
      aria-label="Bean, Gokul's guide"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(leave.current);
        setMode((m) => (m === "idle" ? "peek" : m));
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        leave.current = window.setTimeout(() => setMode((m) => (m === "peek" ? "idle" : m)), 350);
      }}
      className={cn(
        "island-shadow fixed bottom-3 left-1/2 z-[60] flex max-w-[calc(100vw-16px)] -translate-x-1/2 flex-col-reverse overflow-hidden rounded-[26px] bg-night text-white transition-[width] duration-500 ease-[cubic-bezier(0.32,1.25,0.42,1)] min-[1120px]:top-2.5 min-[1120px]:bottom-auto min-[1120px]:flex-col",
        mode === "idle" && "w-[196px]",
        mode === "peek" && "w-[400px]",
        mode === "tour" && "w-[430px]",
        mode === "chat" && "w-[460px]",
      )}
    >
      <div className="flex h-12 shrink-0 items-center gap-2.5 px-1.5">
        <button type="button" onClick={toggle} aria-label={mode === "idle" ? "Open Bean" : "Bean"} aria-expanded={mode !== "idle"} className="grid h-9 w-[58px] shrink-0 place-items-center rounded-full bg-[radial-gradient(120%_120%_at_30%_20%,#2c2c33,#101013)] ring-1 ring-white/10">
          <Eyes mood={mood} />
        </button>
        <button type="button" onClick={toggle} className="min-w-0 flex-1 truncate text-left text-[13px] font-semibold">
          {title}
          {mode !== "idle" && <span className="ml-2 font-normal text-white/45">Gokul's guide</span>}
        </button>
        {mode === "idle" || mode === "peek" ? (
          <ProgressRing />
        ) : (
          <button type="button" onClick={() => setMode("idle")} aria-label="Close" className="mr-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <Icon name="close" />
          </button>
        )}
      </div>

      {mode === "peek" && (
        <div className="fade-in px-3.5 pt-1 pb-3.5">
          <p className="mb-3 px-1 text-sm text-white/75">Want the one minute version? I can walk you through.</p>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={startTour} className={white}>
              <Icon name="play" className="size-3" /> Take the tour
            </button>
            <button type="button" onClick={() => setMode("chat")} className={blue}>
              Ask Bean
            </button>
            <a href={`mailto:${profile.email}`} className={dark}>
              Email
            </a>
          </div>
          <div className="mt-3 flex justify-between gap-1 border-t border-white/10 pt-2.5">
            {TOUR.slice(1).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  scrollToId(t.id);
                  setMode("idle");
                }}
                className="rounded-full px-1.5 py-1 text-xs text-white/60 hover:bg-white/10 hover:text-white"
              >
                {t.id === "values" ? "Values" : t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === "tour" && (
        <div className="fade-in px-3.5 pt-1 pb-3.5">
          <div className="mb-3 flex gap-1 px-1" aria-hidden>
            {TOUR.map((t, i) => (
              <span key={t.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
                <span className="block h-full bg-mark transition-[width] duration-200" style={{ width: i < step ? "100%" : i === step ? `${Math.min(100, (typed / line.length) * 100)}%` : "0%" }} />
              </span>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {line}
          </p>
          <p className={cn("min-h-[66px] px-1 text-[14.5px] leading-snug", !done && "caret")} aria-hidden>
            {line.slice(0, typed)}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {lastStep && done ? (
              <>
                <a href={`mailto:${profile.email}`} className={white}>
                  <Icon name="mail" /> Email Gokul
                </a>
                <button type="button" onClick={startTour} className={dark}>
                  Replay
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => goStep(Math.max(0, step - 1))} disabled={step === 0} aria-label="Previous stop" className={cn(dark, "w-10 px-0 disabled:opacity-35")}>
                  <Icon name="left" />
                </button>
                <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Resume tour" : "Pause tour"} className={cn(white, "w-10 px-0")}>
                  <Icon name={paused ? "play" : "pause"} className="size-3.5" />
                </button>
                <button type="button" onClick={() => goStep(Math.min(TOUR.length - 1, step + 1))} disabled={lastStep} aria-label="Next stop" className={cn(dark, "w-10 px-0 disabled:opacity-35")}>
                  <Icon name="right" />
                </button>
              </>
            )}
            <button type="button" onClick={() => ask(TOUR[step].id === "work" ? "Show me his best project" : TOUR[step].id === "stack" ? "What's his stack?" : TOUR[step].id === "path" ? "Education?" : "Is he open to work?")} className={cn(blue, "ml-auto")}>
              Ask about this
            </button>
          </div>
        </div>
      )}

      {mode === "chat" && (
        <div className="fade-in px-3 pt-1 pb-3">
          <div ref={log} aria-live="polite" className="flex max-h-[min(300px,40svh)] flex-col gap-2 overflow-y-auto px-0.5 py-1">
            {messages.map((m, i) => (
              <div key={i} className={cn("pop-in max-w-[88%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug break-words", m.from === "you" ? "self-end rounded-br-md bg-accent" : "self-start rounded-bl-md bg-white/10")}>
                {m.text}
                {m.go && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("idle");
                      m.go?.run();
                    }}
                    className="mt-2 block rounded-full bg-white px-3 py-1 text-xs font-semibold text-night hover:bg-mark"
                  >
                    {m.go.label} →
                  </button>
                )}
              </div>
            ))}
            {thinking && <div className="caret self-start rounded-2xl bg-white/10 px-3.5 py-2 text-[13.5px] text-white/50">brewing</div>}
          </div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
            {QUESTIONS.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10">
                {q}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="mt-2 flex gap-1.5">
            <label htmlFor="bean-q" className="sr-only">
              Ask Bean about Gokul
            </label>
            <input id="bean-q" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" placeholder="Ask about his work, skills, education…" className="h-10 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/40 focus:bg-white/15" />
            <button type="submit" aria-label="Send" className={cn(blue, "w-10 px-0")}>
              <Icon name="send" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
