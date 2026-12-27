import { useState } from "react";
import { layers } from "@/data/profile";
import { cn } from "@/utils/cn";
import { Mark, Reveal, SectionHead } from "./ui";

const GAP = 44;
const OPEN = 58;

const thickness = (side: string) =>
  [...Array.from({ length: 11 }, (_, k) => `-${k + 1}px ${k + 1}px 0 ${side}`), "-34px 34px 40px -8px rgb(22 24 29 / 0.16)"].join(",");

/** The full stack, literally: an isometric pile you can pull apart. */
export function Stack() {
  const [selected, setSelected] = useState(2);
  const layer = layers[selected];

  return (
    <section id="stack" aria-labelledby="stack-h" className="mx-auto max-w-[1240px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <SectionHead
        id="stack"
        label="Tech arsenal"
        title="The full"
        accent="stack."
        sub={
          <>
            Six layers, top to bottom. <Mark>Point at one</Mark> to pull it out of the pile.
          </>
        }
      />
      <Reveal>
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative h-[350px] sm:h-[500px]">
            <div className="absolute top-0 left-1/2 h-[500px] w-[460px] origin-top -translate-x-1/2 scale-[0.7] sm:scale-100">
              {layers.map((l, i) => {
                const top = i * GAP + (i > selected ? OPEN : 0) + (i === selected ? OPEN / 2 : 0);
                const on = i === selected;
                return (
                  <div key={l.name}>
                    <button
                      type="button"
                      aria-label={`${l.name} layer`}
                      aria-pressed={on}
                      onMouseEnter={() => setSelected(i)}
                      onFocus={() => setSelected(i)}
                      onClick={() => setSelected(i)}
                      className="absolute left-[40px] size-[200px] rounded-[24px] transition-[top,filter] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                      style={{
                        top,
                        zIndex: layers.length - i,
                        background: `linear-gradient(rgb(255 255 255 / 0.13) 1px, transparent 1px) 0 0 / 25px 25px, linear-gradient(90deg, rgb(255 255 255 / 0.13) 1px, transparent 1px) 0 0 / 25px 25px, ${l.face}`,
                        boxShadow: thickness(l.side),
                        transform: "rotateX(58deg) rotateZ(-45deg)",
                        filter: on ? "brightness(1.06)" : "saturate(0.85)",
                      }}
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onMouseEnter={() => setSelected(i)}
                      onClick={() => setSelected(i)}
                      className={cn(
                        "absolute left-[292px] flex items-center gap-2 text-sm whitespace-nowrap transition-all duration-500",
                        on ? "font-semibold text-ink" : "text-muted",
                      )}
                      style={{ top: top + 90, zIndex: 10 }}
                    >
                      <span className={cn("h-px transition-all duration-500", on ? "w-9 bg-ink" : "w-5 bg-line")} />
                      <span className="font-mono text-[11px] opacity-60">0{i + 1}</span>
                      {l.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-7 shadow-[0_1px_2px_rgb(22_24_29/0.08),0_30px_60px_-40px_rgb(22_40_90/0.4)] ring-1 ring-line sm:p-9" aria-live="polite">
            <div key={layer.name} className="fade-in">
              <div className="flex items-center justify-between">
                <span className="h-2 w-14 rounded-full" style={{ background: layer.face }} />
                <span className="font-mono text-xs text-muted">layer {selected + 1} of {layers.length}</span>
              </div>
              <h3 className="mt-5 text-4xl font-semibold tracking-tight">{layer.name}</h3>
              <p className="serif mt-1 text-2xl text-ink2">{layer.line}</p>
              <ul className="mt-6 flex min-h-[84px] flex-wrap content-start gap-2">
                {layer.tools.map((tool, i) => (
                  <li key={tool} className="pop-in rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-medium" style={{ animationDelay: `${i * 45}ms` }}>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex gap-1.5 border-t border-line pt-5">
              {layers.map((l, i) => (
                <button key={l.name} type="button" onClick={() => setSelected(i)} aria-label={`Show ${l.name}`} className="flex-1 py-2">
                  <span className={cn("block h-1.5 rounded-full transition-opacity", i === selected ? "opacity-100" : "opacity-25")} style={{ background: l.side }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
