import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-25px_rgb(11_31_92/0.45)] ring-1 ring-ink/10", className)}>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <i className="size-2.5 rounded-full bg-[#ff6159]" />
        <i className="size-2.5 rounded-full bg-[#ffbd2e]" />
        <i className="size-2.5 rounded-full bg-[#28c941]" />
        <span className="ml-3 min-w-0 truncate rounded-md bg-mist px-2.5 py-0.5 font-mono text-[10.5px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

/** A small CSS 3D cube, a nod to the 3D UI in his first portfolio. */
export function Cube({ size = 84 }: { size?: number }) {
  const half = size / 2;
  const faces = [
    ["HTML", `translateZ(${half}px)`],
    ["CSS", `rotateY(90deg) translateZ(${half}px)`],
    ["JS", `rotateY(180deg) translateZ(${half}px)`],
    ["</>", `rotateY(-90deg) translateZ(${half}px)`],
    ["", `rotateX(90deg) translateZ(${half}px)`],
    ["", `rotateX(-90deg) translateZ(${half}px)`],
  ];
  return (
    <div style={{ perspective: size * 6, width: size, height: size }} aria-hidden>
      <div className="cube relative size-full">
        {faces.map(([label, transform], i) => (
          <span
            key={i}
            className="absolute inset-0 grid place-items-center rounded-lg border border-white/50 bg-white/15 font-mono font-medium text-white"
            style={{ transform, fontSize: size / 6 }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
