import { useEffect, useState } from "react";
import { emit } from "@/events";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { Mark, Reveal, SectionHead } from "./ui";

const panel = "w-full max-w-[460px] rounded-2xl bg-white p-4 shadow-[0_20px_40px_-28px_rgb(22_24_29/0.5)] ring-1 ring-line";
const action = "mt-4 w-full rounded-xl bg-ink py-2.5 text-sm font-semibold text-white transition hover:bg-accent active:scale-[0.98]";

const CHECKS = ["Functional testing", "API testing with Postman", "Manual testing", "Debugging what failed"];

function TestRun() {
  const [passed, setPassed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (passed >= CHECKS.length) {
      setRunning(false);
      emit("bean:mood", "happy");
      return;
    }
    const t = window.setTimeout(() => setPassed((p) => p + 1), 480);
    return () => window.clearTimeout(t);
  }, [running, passed]);

  return (
    <div className={panel}>
      <ul className="space-y-1">
        {CHECKS.map((c, i) => (
          <li key={c} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm">
            <span className={cn("grid size-6 place-items-center rounded-full border transition", i < passed ? "border-leaf bg-leaf text-white" : "border-line text-transparent", running && i === passed && "animate-pulse border-accent bg-accent-soft")}>
              <Icon name="check" className="size-3.5" />
            </span>
            {c}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={action}
        onClick={() => {
          setPassed(0);
          setRunning(true);
        }}
      >
        {running ? "Running…" : passed === CHECKS.length ? "All checks passed · run again" : "Run checks"}
      </button>
    </div>
  );
}

function Rename() {
  const [clean, setClean] = useState(false);
  return (
    <div className={panel}>
      <div className="mb-3 grid grid-cols-2 gap-1 rounded-full bg-mist p-1 text-xs font-semibold">
        {["Before", "After"].map((label, i) => (
          <button key={label} type="button" aria-pressed={clean === !!i} onClick={() => setClean(!!i)} className={cn("rounded-full py-1.5 text-muted", clean === !!i && "bg-white text-ink shadow-sm")}>
            {label}
          </button>
        ))}
      </div>
      <pre key={String(clean)} className="fade-in h-[150px] overflow-auto rounded-xl bg-night p-4 font-mono text-[11.5px] leading-6 text-white/85">
        {clean
          ? `List<Appointment> getUserAppointments(\n        String email) {\n  User user = findUser(email);\n  return appointmentRepository\n    .findByUserIdOrderByScheduledTimeDesc(\n        user.getId());\n}`
          : `List<Appointment> get(\n        String s) {\n  User u = f(s);\n  return repo.q(u.getId());\n}`}
      </pre>
      <p className="mt-3 text-center font-mono text-[10.5px] text-muted">Illustration, based on the booking service</p>
    </div>
  );
}

const DOC: [string, string][] = [
  ["Who", "Signed-in users, with a Bearer token"],
  ["Body", "propertyId, scheduledTime, message, contactPhone"],
  ["Returns", "The appointment, status PENDING"],
  ["Fails", "400 with the reason"],
];

function Docs() {
  const [shown, setShown] = useState(1);
  return (
    <div className={panel}>
      <p className="flex items-center gap-2 border-b border-line pb-3 font-mono text-[13px]">
        <span className="rounded-md bg-java-soft px-2 py-0.5 text-[11px] font-medium text-java">POST</span>/api/appointments
      </p>
      <dl className="min-h-[172px]">
        {DOC.slice(0, shown).map(([k, v]) => (
          <div key={k} className="pop-in grid grid-cols-[72px_1fr] gap-2 border-b border-line py-2.5 text-[13px] last:border-0">
            <dt className="font-mono text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className={action} onClick={() => setShown((s) => (s >= DOC.length ? 1 : s + 1))}>
        {shown >= DOC.length ? "Documented ✓ · reset" : "Document the next line"}
      </button>
    </div>
  );
}

const TOOLS = ["Java", "Blockchain", "Spring Boot", "Quantum ML", "React", "Web3 guru", "PostgreSQL", "10× ninja", "Git", "Metaverse"];
const HYPE = new Set(["Blockchain", "Quantum ML", "Web3 guru", "10× ninja", "Metaverse"]);

function Honest() {
  const [honest, setHonest] = useState(false);
  return (
    <div className={panel}>
      <p className="mb-3 font-mono text-xs text-muted">{honest ? "// what he can talk about" : "// a suspicious tech list"}</p>
      <ul className="flex min-h-[132px] flex-wrap content-start gap-2">
        {TOOLS.map((t) => {
          const hype = HYPE.has(t);
          return (
            <li
              key={t}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-500",
                hype && honest ? "bg-transparent text-muted line-through opacity-35" : "bg-mist",
                !hype && honest && "bg-leaf-soft text-leaf",
              )}
            >
              {t}
            </li>
          );
        })}
      </ul>
      <button type="button" className={action} onClick={() => setHonest((h) => !h)}>
        {honest ? "Bring the hype back" : "Make it honest"}
      </button>
    </div>
  );
}

const VALUES = [
  { title: "Working software", text: "If it doesn't run, it isn't done. I test features by hand and check API responses in Postman before I call them finished.", Toy: TestRun },
  { title: "Readable code", text: "Someone will read this code after me, often me. A good name saves the next person a detour.", Toy: Rename },
  { title: "Clear documentation", text: "A good endpoint comes with instructions: who can call it, what it needs and what comes back.", Toy: Docs },
  { title: "Honest engineering", text: "I'd rather list the tools I can talk about than every logo I have seen once.", Toy: Honest },
];

export function Values() {
  const [tab, setTab] = useState(0);
  const { title, text, Toy } = VALUES[tab];

  return (
    <section id="values" aria-labelledby="values-h" className="mx-auto max-w-[1240px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <SectionHead
        id="values"
        label="How I work"
        title="Four things I"
        accent="value."
        sub={
          <>
            “I value working software, readable code, clear documentation, and <Mark>honest engineering</Mark> over inflated tech lists.”
          </>
        }
      />
      <Reveal>
        <div role="tablist" aria-label="Four values" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <button
              key={v.title}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={cn(
                "rounded-2xl border border-line px-4 py-4 text-left transition hover:bg-white",
                i === tab && "border-transparent bg-white shadow-[0_14px_30px_-22px_rgb(22_24_29/0.6)] ring-[1.5px] ring-accent",
              )}
            >
              <span className={cn("font-mono text-xs", i === tab ? "text-accent" : "text-muted")}>0{i + 1}</span>
              <span className="mt-2 block leading-snug font-semibold">{v.title}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-3 grid grid-cols-1 overflow-hidden rounded-[28px] bg-mist md:grid-cols-[1.1fr_0.9fr]">
          <div key={tab} className="fade-in flex min-h-[340px] items-center justify-center p-5 sm:p-9">
            <Toy />
          </div>
          <div key={`t${tab}`} className="fade-in flex flex-col justify-center p-7 sm:p-10">
            <span className="serif text-6xl text-accent">0{tab + 1}</span>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-balance">{title}.</h3>
            <p className="mt-4 max-w-[28em] leading-relaxed text-ink2">{text}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
