import { useState } from "react";
import home from "@/assets/realestate-home.webp";
import listings from "@/assets/realestate-listings.webp";
import type { Visual } from "@/data/profile";
import { cn } from "@/utils/cn";
import { BrowserFrame, Cube } from "./Art";
import { Icon } from "./Icon";

const box = "w-full max-w-[440px]";

function Flow() {
  const nodes = [
    ["React SPA", "components + Axios services", "bg-accent text-white"],
    ["Spring Security", "JWT filter, method rules", "bg-java text-white"],
    ["8 controllers", "request + response DTOs", "bg-white"],
    ["Services", "business rules", "bg-white"],
    ["Spring Data JPA", "repositories", "bg-white"],
    ["PostgreSQL", "8 tables", "bg-leaf text-white"],
  ];
  return (
    <ol className={box}>
      {nodes.map(([name, sub, tone], i) => (
        <li key={name} className="pop-in" style={{ animationDelay: `${i * 90}ms` }}>
          <div className={cn("flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 shadow-sm", tone)}>
            <b className="text-sm">{name}</b>
            <span className="truncate font-mono text-[11px] opacity-75">{sub}</span>
          </div>
          {i < nodes.length - 1 && <span aria-hidden className="mx-auto block h-3 w-px bg-ink/30" />}
        </li>
      ))}
    </ol>
  );
}

function Roles() {
  const cols = ["Visitor", "Signed in", "Owner", "Admin"];
  const rows: [string, number][] = [
    ["Browse listings", 0],
    ["Book a visit", 1],
    ["Approve a visit", 2],
    ["Complete a sale", 3],
    ["Manage users", 3],
  ];
  return (
    <div className={cn(box, "overflow-x-auto rounded-2xl bg-white p-3 text-ink shadow-sm")}>
      <table className="w-full text-[12.5px]">
        <thead>
          <tr className="text-muted">
            <th className="p-2 text-left font-medium">Action</th>
            {cols.map((c) => (
              <th key={c} className="p-1 text-center text-[11px] font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([action, min]) => (
            <tr key={action} className="border-t border-line">
              <td className="p-2 font-medium">{action}</td>
              {cols.map((c, i) => (
                <td key={c} className="p-1 text-center">
                  {i >= min ? (
                    <span className="inline-grid size-5 place-items-center rounded-full bg-leaf-soft text-leaf">
                      <Icon name="check" className="size-3" />
                      <span className="sr-only">yes</span>
                    </span>
                  ) : (
                    <span className="text-muted/50">–</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pipeline() {
  const jobs = [
    ["git push", "to main"],
    ["Backend: test & build", "Java 17 · Maven · PostgreSQL 16"],
    ["Frontend: lint & build", "Node 20 · Vite"],
    ["Deploy to Render", "runs after both pass"],
  ];
  return (
    <div className={cn(box, "rounded-2xl bg-night p-5 text-white")}>
      <p className="mb-4 font-mono text-[11px] text-white/45">.github/workflows/deploy.yml</p>
      {jobs.map(([name, sub], i) => (
        <div key={name} className="pop-in flex gap-3" style={{ animationDelay: `${i * 260}ms` }}>
          <div className="flex flex-col items-center">
            <span className="grid size-7 place-items-center rounded-full bg-leaf">
              <Icon name="check" className="size-3.5" />
            </span>
            {i < jobs.length - 1 && <span className="h-7 w-px bg-white/25" />}
          </div>
          <div>
            <b className="text-sm">{name}</b>
            <p className="font-mono text-[11px] text-white/55">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Fluid() {
  const [width, setWidth] = useState(100);
  return (
    <div className={box}>
      <div className="h-[250px] rounded-2xl border border-dashed border-ink/30 p-1.5">
        <div className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-sm" style={{ width: `${width}%` }}>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(82px,1fr))] gap-2">
            {["#f7b7a3", "#9fc3ff", "#ffe17a", "#a8e0bc", "#d9b8ff", "#cfd5df"].map((c) => (
              <span key={c} className="block h-[68px] rounded-lg" style={{ background: c }} />
            ))}
          </div>
        </div>
      </div>
      <label className="mt-4 flex items-center gap-3 font-mono text-xs">
        <span className="w-[92px] shrink-0">width: {width}%</span>
        <input type="range" min={34} max={100} value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full accent-(--color-accent)" />
      </label>
    </div>
  );
}

function Shop() {
  return (
    <BrowserFrame url="fashion store · sketch" className={box}>
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <b className="serif text-xl">atelier</b>
          <span className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <i key={i} className="block h-1.5 w-8 rounded bg-line" />
            ))}
          </span>
        </div>
        <div className="mb-3 h-20 rounded-xl bg-gradient-to-r from-[#ffd9cc] to-[#e7dcff]" />
        <div className="grid grid-cols-3 gap-2.5">
          {["#f7b7a3", "#9fc3ff", "#a8e0bc"].map((c) => (
            <div key={c}>
              <div className="h-24 rounded-lg" style={{ background: c }} />
              <i className="mt-2 block h-1.5 w-3/4 rounded bg-line" />
              <i className="mt-1.5 block h-1.5 w-1/3 rounded bg-ink/60" />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

type Row = { id: number; grade: string };

function Crud() {
  const [rows, setRows] = useState<Row[]>([
    { id: 1, grade: "A" },
    { id: 2, grade: "B" },
  ]);
  const [nextId, setNextId] = useState(3);
  const [sql, setSql] = useState("SELECT * FROM students;");
  const [flash, setFlash] = useState<number | "all" | null>(null);
  const name = (id: number) => `Student ${String.fromCharCode(64 + ((id - 1) % 26) + 1)}`;
  const last = rows[rows.length - 1];

  const act = (kind: "Create" | "Read" | "Update" | "Delete") => {
    if (kind === "Create" && rows.length < 5) {
      setRows([...rows, { id: nextId, grade: "B" }]);
      setNextId(nextId + 1);
      setSql(`INSERT INTO students (name, grade) VALUES ('${name(nextId)}', 'B');`);
      setFlash(nextId);
    }
    if (kind === "Read") {
      setSql("SELECT * FROM students;");
      setFlash("all");
    }
    if (kind === "Update" && last) {
      setRows(rows.map((r) => (r.id === last.id ? { ...r, grade: "A+" } : r)));
      setSql(`UPDATE students SET grade = 'A+' WHERE id = ${last.id};`);
      setFlash(last.id);
    }
    if (kind === "Delete" && last) {
      setRows(rows.slice(0, -1));
      setSql(`DELETE FROM students WHERE id = ${last.id};`);
      setFlash(null);
    }
    window.setTimeout(() => setFlash(null), 900);
  };

  return (
    <div className={box}>
      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {(["Create", "Read", "Update", "Delete"] as const).map((k) => (
          <button key={k} type="button" onClick={() => act(k)} className="rounded-xl bg-ink py-2 text-xs font-semibold text-white transition hover:bg-accent active:scale-95">
            {k}
          </button>
        ))}
      </div>
      <div className="min-h-[196px] rounded-2xl bg-white p-2 text-ink shadow-sm">
        {rows.length === 0 && <p className="p-4 text-center text-sm text-muted">No records. Press Create.</p>}
        {rows.map((r) => (
          <div key={r.id} className={cn("grid grid-cols-[40px_1fr_40px] rounded-lg px-3 py-2 text-sm transition-colors duration-500", (flash === r.id || flash === "all") && "bg-mark")}>
            <span className="font-mono text-muted">{r.id}</span>
            <span>{name(r.id)}</span>
            <b>{r.grade}</b>
          </div>
        ))}
      </div>
      <p className="mt-3 min-h-[38px] rounded-xl bg-night px-3 py-2.5 font-mono text-[11px] text-[#9fe8b8]">{sql}</p>
      <p className="mt-2 text-center font-mono text-[10.5px] opacity-60">A toy version with sample data</p>
    </div>
  );
}

function Oop() {
  return (
    <div className={box}>
      <div className="overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white font-mono text-[13px] text-ink">
        <p className="border-b-[1.5px] border-ink bg-mark px-4 py-2.5 text-center font-medium">«class» Student</p>
        <p className="border-b-[1.5px] border-ink px-4 py-3 leading-7">
          - id : int
          <br />- name : String
          <br />- grade : String
        </p>
        <p className="px-4 py-3 leading-7">
          + getGrade() : String
          <br />+ updateGrade(grade) : void
        </p>
      </div>
      <p className="mt-3 text-center font-mono text-[10.5px] opacity-60">A sketch of the idea, not the project source</p>
    </div>
  );
}

function Ship() {
  const stages = [
    ["Structure", "HTML5 · CSS3 · JavaScript"],
    ["Depth", "3D UI elements"],
    ["Iterate", "Git · GitHub"],
  ];
  return (
    <div className={cn(box, "space-y-3")}>
      {stages.map(([t, s], i) => (
        <div key={t} className="pop-in flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-sm" style={{ animationDelay: `${i * 160}ms` }}>
          <span className="serif text-3xl text-accent">{i + 1}</span>
          <div>
            <b>{t}</b>
            <p className="font-mono text-xs text-muted">{s}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case "home":
    case "listings":
      return (
        <BrowserFrame url="realestate-frontend-iple.onrender.com" className="w-full">
          <img src={kind === "home" ? home : listings} alt={kind === "home" ? "Home page of the Real Estate app" : "Property listings from the live app"} className="block w-full" />
        </BrowserFrame>
      );
    case "flow":
      return <Flow />;
    case "roles":
      return <Roles />;
    case "pipeline":
      return <Pipeline />;
    case "fluid":
      return <Fluid />;
    case "shop":
      return <Shop />;
    case "crud":
      return <Crud />;
    case "oop":
      return <Oop />;
    case "cube":
      return (
        <div className="grid size-[260px] place-items-center rounded-full bg-accent">
          <Cube size={118} />
        </div>
      );
    case "ship":
      return <Ship />;
  }
}
