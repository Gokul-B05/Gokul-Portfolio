import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { scrollToId, useActiveSection } from "./ui";

const NAV = [
  ["work", "Work"],
  ["stack", "Stack"],
  ["path", "Path"],
  ["contact", "Contact"],
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [inspect, setInspect] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("inspect", inspect);
    return () => document.documentElement.classList.remove("inspect");
  }, [inspect]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300",
          scrolled && "bg-paper/85 shadow-[0_1px_0_rgb(22_24_29/0.08)] backdrop-blur-xl",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => scrollToId("top")} className="flex items-baseline gap-2.5 py-2">
              <b className="text-[17px] font-semibold tracking-tight">{profile.name}</b>
              <span className="hidden font-mono text-xs text-muted xl:inline">java full stack</span>
            </button>
            <button
              type="button"
              onClick={() => setInspect((v) => !v)}
              aria-pressed={inspect}
              aria-label="Toggle inspect mode"
              title="Inspect mode"
              className={cn(
                "hidden size-9 place-items-center rounded-full text-muted transition hover:bg-mist hover:text-ink md:grid",
                inspect && "bg-accent-soft text-accent-deep",
              )}
            >
              <Icon name="inspect" />
            </button>
          </div>

          <nav aria-label="Sections" className="flex items-center gap-0.5">
            {NAV.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToId(id)}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative hidden rounded-full px-3 py-2 text-[14.5px] font-medium text-ink2 transition hover:bg-mist hover:text-ink sm:block",
                  active === id && "text-ink",
                )}
              >
                {label}
                <span
                  className={cn(
                    "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 scale-0 rounded-full bg-accent transition-transform",
                    active === id && "scale-100",
                  )}
                />
              </button>
            ))}
            <span className="mx-2 hidden h-5 w-px bg-line sm:block" />
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center gap-2 rounded-full bg-accent-soft px-4 text-sm font-semibold text-accent-deep transition hover:bg-accent hover:text-white"
            >
              <Icon name="download" />
              Resume
            </a>
          </nav>
        </div>
      </header>

      {inspect && (
        <p className="pop-in fixed bottom-20 left-4 z-50 rounded-xl bg-night px-4 py-2.5 font-mono text-xs text-white shadow-xl min-[1120px]:bottom-4">
          <span className="text-java">*</span> {"{ outline: 1px solid }"} · inspect mode on
        </p>
      )}
    </>
  );
}
