import { useCallback, useEffect, useRef, useState } from "react";
import { emit, useAppEvent } from "@/events";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { prefersReducedMotion } from "./ui";

type Step = { layer: string; code: string };
type Endpoint = { tab: string; method: "GET" | "POST"; path: string; steps: Step[]; body: string; note: string };

// The call chain below mirrors the controllers and services in the Real Estate repository.
const ENDPOINTS: Endpoint[] = [
  {
    tab: "Browse",
    method: "GET",
    path: "/api/properties",
    steps: [
      { layer: "React", code: "api.get('/api/properties')" },
      { layer: "Spring Security", code: "public route · permitAll()" },
      { layer: "Controller", code: "PropertyController.getAll()" },
      { layer: "Service + JPA", code: "propertyRepository.findAll()" },
      { layer: "PostgreSQL", code: "SELECT * FROM properties;" },
    ],
    body: `[ { "title": "Villa 2", "location": "Thanjavur",\n    "price": 6000000, "propertyType": "SALE" },\n  … ]`,
    note: "listings on screen",
  },
  {
    tab: "Log in",
    method: "POST",
    path: "/api/auth/login",
    steps: [
      { layer: "React", code: "send { email, password }" },
      { layer: "Spring Security", code: "open route · no token yet" },
      { layer: "Controller", code: "AuthController.login()" },
      { layer: "BCrypt + JWT", code: "matches() → generateToken()" },
      { layer: "PostgreSQL", code: "find user by email" },
    ],
    body: `{\n  "token": "eyJhbGciOiJIUzI1NiJ9.…"\n}`,
    note: "signed in",
  },
  {
    tab: "Book a visit",
    method: "POST",
    path: "/api/appointments",
    steps: [
      { layer: "React", code: "send booking + Bearer token" },
      { layer: "Spring Security", code: "JwtAuthenticationFilter ✓" },
      { layer: "Controller", code: "requestAppointment()" },
      { layer: "Service", code: "no duplicate pending visit" },
      { layer: "PostgreSQL", code: "INSERT INTO appointments" },
    ],
    body: `{\n  "propertyId": 4,\n  "propertyTitle": "Villa 2",\n  "status": "PENDING"\n}`,
    note: "visit requested",
  },
];

const ROW = 50;

export function RequestPlayground() {
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState(-1); // -1 idle, 0..4 going down, 5 coming back, 6 done
  const timers = useRef<number[]>([]);
  const endpoint = ENDPOINTS[active];
  const running = stage >= 0 && stage < 6;

  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const run = useCallback(() => {
    clear();
    if (prefersReducedMotion()) {
      setStage(6);
      return;
    }
    setStage(0);
    for (let s = 1; s <= 5; s++) timers.current.push(window.setTimeout(() => setStage(s), s * 430));
    timers.current.push(
      window.setTimeout(() => {
        setStage(6);
        emit("bean:mood", "happy");
      }, 5 * 430 + 560),
    );
  }, []);

  useEffect(() => {
    const t = window.setTimeout(run, 1100);
    return () => {
      window.clearTimeout(t);
      clear();
    };
  }, [run]);

  useAppEvent("playground:run", run);

  const packetRow = stage >= 0 && stage <= 4 ? stage : 0;

  return (
    <div className="relative w-full max-w-[470px] justify-self-center overflow-hidden rounded-[28px] bg-white shadow-[0_1px_2px_rgb(22_24_29/0.08),0_30px_60px_-30px_rgb(22_40_90/0.35)] ring-1 ring-line lg:justify-self-end">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="hidden font-mono text-xs text-muted sm:block">try-a-request.http</p>
        <div role="tablist" aria-label="Choose a request" className="flex flex-1 gap-1 rounded-full bg-mist p-1 sm:flex-none">
          {ENDPOINTS.map((e, i) => (
            <button
              key={e.tab}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => {
                setActive(i);
                run();
              }}
              className={cn(
                "flex-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap text-muted transition",
                i === active && "bg-white text-ink shadow-sm",
              )}
            >
              {e.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-paper p-1.5 pl-2">
          <span
            className={cn(
              "rounded-lg px-2 py-1 font-mono text-[11px] font-medium",
              endpoint.method === "GET" ? "bg-leaf-soft text-leaf" : "bg-java-soft text-java",
            )}
          >
            {endpoint.method}
          </span>
          <code className="min-w-0 flex-1 truncate font-mono text-[13px]">{endpoint.path}</code>
          <button
            type="button"
            onClick={run}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-accent px-3.5 text-[13px] font-semibold text-white transition hover:bg-accent-deep active:scale-95"
          >
            <Icon name="send" className="size-3.5" />
            Send
          </button>
        </div>

        <ol className="relative my-3" aria-label="Request path">
          <span aria-hidden className="absolute top-[25px] bottom-[25px] left-[17px] w-px bg-line" />
          <span
            aria-hidden
            className={cn(
              "absolute left-[11px] z-10 size-[13px] rounded-full ring-4 transition-[top,opacity,background] ease-in-out",
              stage === 5 ? "bg-leaf ring-leaf/20 duration-500" : "bg-accent ring-accent/20 duration-[380ms]",
              running ? "opacity-100" : "opacity-0",
            )}
            style={{ top: packetRow * ROW + ROW / 2 - 6.5 }}
          />
          {endpoint.steps.map((s, i) => {
            const on = stage === i;
            const done = stage > i || stage >= 5;
            return (
              <li key={s.layer} className="flex items-center gap-3" style={{ height: ROW }}>
                <span
                  className={cn(
                    "grid size-[35px] shrink-0 place-items-center rounded-full border bg-white font-mono text-[11px] transition",
                    on && "border-accent text-accent",
                    done && "border-leaf bg-leaf-soft text-leaf",
                    !on && !done && "border-line text-muted",
                  )}
                >
                  {done ? <Icon name="check" /> : i + 1}
                </span>
                <div
                  className={cn(
                    "flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl px-3 py-1.5 transition",
                    on && "bg-accent-soft",
                  )}
                >
                  <span className="shrink-0 text-[13px] font-semibold">{s.layer}</span>
                  <code className="truncate font-mono text-[11.5px] text-muted">{s.code}</code>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="h-[132px] bg-night px-5 py-3.5 font-mono text-[11.5px] leading-relaxed text-white/90" aria-live="polite">
        {stage === 6 ? (
          <div key={active} className="fade-in">
            <p className="mb-1.5 flex justify-between">
              <span className="text-[#6ee79a]">● 200 OK · {endpoint.note}</span>
              <span className="text-white/40">sample</span>
            </p>
            <pre className="whitespace-pre-wrap text-white/75">{endpoint.body}</pre>
          </div>
        ) : (
          <p className={cn("text-white/45", running && "caret")}>
            {running ? "waiting for response" : "// press Send to follow a request through the stack"}
          </p>
        )}
      </div>
    </div>
  );
}
