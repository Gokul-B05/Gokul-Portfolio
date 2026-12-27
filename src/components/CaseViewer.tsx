import { useEffect, useRef, useState } from "react";
import { projects, type ProjectId } from "@/data/profile";
import { emit, useAppEvent } from "@/events";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { CaseVisual } from "./Visuals";

const TONES: Record<ProjectId, string> = {
  estate: "bg-[#dfe7ff]",
  fashion: "bg-[#e9ebf0]",
  grades: "bg-[#ffedad]",
  folio: "bg-[#dfe7ff]",
};

export function CaseViewer() {
  const [id, setId] = useState<ProjectId | null>(null);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const project = projects.find((p) => p.id === id);
  const count = project?.slides.length ?? 0;

  useAppEvent("case:open", (next) => {
    returnTo.current = document.activeElement as HTMLElement | null;
    setId(next);
    setIndex(0);
  });

  const close = () => {
    setId(null);
    returnTo.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!id) return;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, count - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      if (e.key === "Tab" && dialog.current) {
        // keep keyboard focus inside the open file
        const items = dialog.current.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input");
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [id, count]);

  if (!project) return null;
  const slide = project.slides[Math.min(index, count - 1)];
  const atEnd = index === count - 1;

  return (
    <div className="fade-in fixed inset-0 z-[80] flex items-end justify-center bg-ink/45 backdrop-blur-md sm:items-center sm:p-6" onClick={close}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case file`}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="pop-in relative grid max-h-[94svh] grid-cols-1 w-full max-w-[1080px] overflow-y-auto rounded-t-[28px] bg-white outline-none sm:rounded-[28px] md:h-[620px] md:grid-cols-[1.15fr_0.85fr] md:overflow-hidden"
      >
        <div className={cn("flex min-h-[340px] flex-col p-4 sm:p-6 md:min-h-0", TONES[project.id])}>
          <div className="mb-4 flex gap-1.5 pr-12 md:pr-0">
            {project.slides.map((s, i) => (
              <button key={s.kicker} type="button" onClick={() => setIndex(i)} aria-label={`Go to part ${i + 1}: ${s.kicker}`} className="flex-1 py-2">
                <span className={cn("block h-1 rounded-full transition-colors duration-300", i <= index ? "bg-ink" : "bg-ink/15")} />
              </button>
            ))}
          </div>
          <div key={`${project.id}-${index}`} className="fade-in flex min-h-0 flex-1 items-center justify-center overflow-auto py-1">
            <CaseVisual kind={slide.visual} />
          </div>
        </div>

        <div className="flex min-h-0 flex-col p-6 sm:p-8">
          <p className="pr-10 font-mono text-xs text-muted">
            {project.no} · {project.name}
          </p>
          <div key={index} className="fade-in mt-7 min-h-0 flex-1 overflow-y-auto" aria-live="polite">
            <p className="font-mono text-[11px] tracking-widest text-accent uppercase">{slide.kicker}</p>
            <h3 className="mt-2 text-[28px] leading-[1.12] font-semibold tracking-tight text-balance">{slide.title}</h3>
            <p className="mt-4 leading-relaxed text-ink2">{slide.body}</p>
            {slide.points && (
              <ul className="mt-4 space-y-2 text-sm">
                {slide.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-leaf" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-6 flex flex-wrap gap-1.5 text-xs font-medium text-ink2">
              {project.tags.map((t) => (
                <li key={t} className="rounded-full bg-mist px-2.5 py-1">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                  Live <Icon name="out" />
                </a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline">
                  <Icon name="github" /> Code
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setId(null);
                  emit("bean:ask", `Tell me about the ${project.name}`);
                }}
                className="rounded-full px-3 py-1.5 ring-1 ring-ink/80 transition ring-inset hover:bg-ink hover:text-white"
              >
                Ask Bean
              </button>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label="Previous part" className="grid size-10 place-items-center rounded-full bg-mist transition hover:bg-line disabled:opacity-35">
                <Icon name="left" />
              </button>
              <span className="min-w-9 text-center font-mono text-xs text-muted">
                {index + 1}/{count}
              </span>
              <button
                type="button"
                onClick={() => (atEnd ? close() : setIndex(index + 1))}
                aria-label={atEnd ? "Finish and close" : "Next part"}
                className="grid size-10 place-items-center rounded-full bg-ink text-white transition hover:bg-accent"
              >
                <Icon name={atEnd ? "check" : "right"} />
              </button>
            </div>
          </div>
        </div>

        <button type="button" onClick={close} aria-label="Close case file" className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 shadow ring-1 ring-ink/10 transition hover:bg-ink hover:text-white">
          <Icon name="close" />
        </button>
      </div>
    </div>
  );
}
