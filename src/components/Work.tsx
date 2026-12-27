import type { ReactNode } from "react";
import home from "@/assets/realestate-home.webp";
import listings from "@/assets/realestate-listings.webp";
import { links, projects, type ProjectId } from "@/data/profile";
import { emit } from "@/events";
import { cn } from "@/utils/cn";
import { BrowserFrame, Cube } from "./Art";
import { Icon } from "./Icon";
import { Mark, Reveal, SectionHead } from "./ui";

const open = (id: ProjectId) => emit("case:open", id);

function Featured() {
  return (
    <article className="relative grid grid-cols-1 gap-9 overflow-hidden rounded-[32px] bg-[#dfe7ff] p-6 text-[#0b1f5c] sm:p-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:p-11">
      <div aria-hidden className="dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(100deg,transparent_35%,#000)]" />
      <div className="relative flex flex-col">
        <p className="flex items-center justify-between font-mono text-xs">
          <span className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-accent text-white">
              <Icon name="layers" />
            </span>
            Real Estate
          </span>
          <span className="opacity-70">01 / 04</span>
        </p>
        <p className="mt-9 flex items-end gap-3 leading-none">
          <span className="text-[clamp(92px,10vw,136px)] leading-[0.82] font-semibold tracking-[-0.065em]">33</span>
          <span className="pb-1 text-lg leading-tight font-semibold">
            REST
            <br />
            endpoints
          </span>
        </p>
        <h3 className="mt-6 text-[clamp(23px,2.2vw,30px)] leading-[1.18] font-semibold tracking-tight text-balance">
          Find a home, book a visit, track the sale. All on one Spring Boot API.
        </h3>
        <p className="mt-3 text-sm leading-relaxed opacity-75">
          Real Estate Management System · Full-stack project
          <br />
          Java, Spring Boot, React.js, PostgreSQL · 2025 – 2026
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5 text-[12.5px] font-medium">
          {["8 database tables", "JWT + 2 roles", "Docker Compose", "GitHub Actions"].map((t) => (
            <li key={t} className="rounded-full bg-white/65 px-3 py-1">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => open("estate")}
            className="group flex h-11 items-center gap-2 rounded-full bg-[#0b1f5c] px-5 text-sm font-semibold text-white transition hover:bg-accent"
          >
            Open the case file
            <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href={links.estateLive}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-white/70 px-4 text-sm font-semibold transition hover:bg-white"
          >
            Live demo <Icon name="out" />
          </a>
          <a
            href={links.estateRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-white/70 px-4 text-sm font-semibold transition hover:bg-white"
          >
            <Icon name="github" /> Code
          </a>
        </div>
      </div>

      <button type="button" onClick={() => open("estate")} aria-label="Open the Real Estate case file" className="group relative self-center text-left">
        <BrowserFrame url="realestate-frontend-iple.onrender.com" className="transition duration-500 group-hover:-translate-y-1.5">
          <div className="relative aspect-[1100/688] overflow-hidden">
            <img src={home} alt="Home page of the Real Estate app" className="size-full object-cover object-top" />
            <img
              src={listings}
              alt=""
              className="absolute inset-0 size-full object-cover object-top opacity-0 transition duration-700 group-hover:opacity-100"
            />
          </div>
        </BrowserFrame>
        <span className="mt-3 block text-center font-mono text-[11px] opacity-60">
          Real screenshots<span className="hidden [@media(hover:hover)]:inline"> · hover to see the listings</span>
        </span>
      </button>
    </article>
  );
}

function CaseCard({
  id,
  art,
  figure,
  title,
  className,
  chip,
  extra,
}: {
  id: ProjectId;
  art: ReactNode;
  figure: string;
  title: string;
  className: string;
  chip: string;
  extra?: ReactNode;
}) {
  const p = projects.find((x) => x.id === id)!;
  return (
    <article className={cn("group flex h-full flex-col rounded-[28px] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(22_24_29/0.4)]", className)}>
      <p className="flex justify-between gap-3 font-mono text-xs opacity-75">
        <span>{p.name}</span>
        <span className="shrink-0">{p.no} / 04</span>
      </p>
      <div className="my-6 flex h-36 items-center justify-center">{art}</div>
      <p className="mt-auto text-[46px] leading-none font-semibold tracking-[-0.05em]">{figure}</p>
      <h3 className="mt-3 text-xl leading-snug font-semibold tracking-tight text-balance">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-1.5 text-xs font-medium">
        {p.tags.map((t) => (
          <li key={t} className={cn("rounded-full px-2.5 py-1", chip)}>
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => open(id)} className="flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
          Open the file <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        {extra}
      </div>
    </article>
  );
}

/** Narrows on hover, so the products visibly reflow. */
function FashionArt() {
  return (
    <div className="h-full w-full transition-[width] duration-700 ease-in-out group-hover:w-[58%]" aria-hidden>
      <div className="grid h-full grid-cols-[repeat(auto-fill,minmax(54px,1fr))] content-start gap-2 overflow-hidden rounded-xl bg-white/[0.07] p-2.5">
        {["#f7b7a3", "#9fc3ff", "#ffe17a", "#a8e0bc", "#d9b8ff", "#ffffff"].map((c) => (
          <span key={c} className="h-[56px] rounded-lg p-1.5" style={{ background: c }}>
            <span className="mt-7 block h-1 w-3/4 rounded bg-ink/40" />
            <span className="mt-1 block h-1 w-1/2 rounded bg-ink/25" />
          </span>
        ))}
      </div>
    </div>
  );
}

function GradesArt() {
  const rows = [
    ["01", "Student A", "A"],
    ["02", "Student B", "B+"],
    ["03", "Student C", "A+"],
  ];
  return (
    <div className="w-full overflow-hidden rounded-xl bg-white text-ink shadow-sm" aria-hidden>
      <div className="grid grid-cols-[36px_1fr_40px] border-b border-line px-3 py-2 font-mono text-[10.5px] text-muted">
        <span>id</span>
        <span>name</span>
        <span>grade</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r[0]}
          className={cn(
            "grid grid-cols-[36px_1fr_40px] px-3 py-1.5 text-[13px] transition duration-500",
            i === 2 && "-translate-x-3 bg-leaf-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
          )}
        >
          <span className="font-mono text-muted">{r[0]}</span>
          <span>{r[1]}</span>
          <b>{r[2]}</b>
        </div>
      ))}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-h" className="mx-auto max-w-[1240px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <SectionHead
        id="work"
        label="Selected work"
        title="Four case"
        accent="files."
        sub={
          <>
            Each one is a short story, told one idea at a time. <Mark>Open a file</Mark> and tap through.
          </>
        }
      />
      <Reveal>
        <Featured />
      </Reveal>
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <Reveal>
          <CaseCard
            id="fashion"
            art={<FashionArt />}
            figure="Fluid."
            title="A storefront that folds to fit any screen."
            className="bg-night text-white"
            chip="bg-white/10"
          />
        </Reveal>
        <Reveal delay={90}>
          <CaseCard id="grades" art={<GradesArt />} figure="CRUD" title="Student records, managed the object-oriented way." className="bg-[#ffedad] text-[#3d2c00]" chip="bg-ink/[0.07]" />
        </Reveal>
        <Reveal delay={180}>
          <CaseCard
            id="folio"
            art={<Cube />}
            figure="3D"
            title="A first home on the web, built from scratch."
            className="bg-accent text-white"
            chip="bg-white/15"
            extra={
              <a href={links.folioRepo} target="_blank" rel="noopener noreferrer" aria-label="Portfolio code on GitHub" className="grid size-9 place-items-center rounded-full bg-white/15 transition hover:bg-white hover:text-accent">
                <Icon name="github" />
              </a>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
