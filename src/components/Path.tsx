import { path } from "@/data/profile";
import { cn } from "@/utils/cn";
import { Mark, Reveal, SectionHead } from "./ui";

export function Path() {
  return (
    <section id="path" aria-labelledby="path-h" className="mx-auto max-w-[1240px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <SectionHead
        id="path"
        label="2019 → now"
        title="The"
        accent="path."
        sub={
          <>
            <Mark>From school in Thanjavur to full-stack work in Chennai.</Mark> The tools change. The habit of learning stays.
          </>
        }
      />
      <ol className="border-t border-line">
        {path.map((row) => (
          <li key={row.org + row.role} className="border-b border-line">
            <Reveal>
              <div className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-2xl py-6 transition-all duration-300 hover:bg-white md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.5fr)_128px] md:hover:px-4">
                <p className="flex min-w-0 items-center gap-4 text-lg font-semibold tracking-tight">
                  <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-2xl font-mono text-xs font-medium transition group-hover:-rotate-6", row.tone)}>
                    {row.mono}
                  </span>
                  {row.org}
                </p>
                <span
                  className={cn(
                    "justify-self-end rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap md:order-last",
                    row.now ? "bg-leaf-soft text-leaf" : "bg-mist text-ink2",
                  )}
                >
                  {row.now && <span className="mr-1.5 inline-block size-1.5 rounded-full bg-leaf align-middle" />}
                  {row.date}
                </span>
                <p className="col-span-2 text-[15px] font-medium md:col-span-1">{row.role}</p>
                <p className="col-span-2 text-[15px] leading-relaxed text-muted md:col-span-1">{row.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
