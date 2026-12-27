import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { emit } from "@/events";
import { Icon } from "./Icon";
import { Mark, Reveal, scrollToId, useCopy } from "./ui";

const outline = "flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-white/45 ring-inset transition hover:bg-white/12 hover:ring-white";

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-widest text-white/60 uppercase">{label}</p>
      <div className="mt-1.5 text-[15px]">{children}</div>
    </div>
  );
}

export function Contact() {
  const [copied, copy] = useCopy(profile.email);

  return (
    <section id="contact" aria-labelledby="contact-h" className="px-3 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <div className="relative mx-auto max-w-[1144px] overflow-hidden rounded-[36px] bg-accent px-6 py-14 text-white sm:px-14 sm:py-20">
        <svg className="pointer-events-none absolute -top-56 -right-72 size-[520px] sm:-top-32 sm:-right-24" viewBox="0 0 520 520" fill="none" aria-hidden>
          <circle cx="260" cy="260" r="120" stroke="rgb(255 255 255 / 0.3)" />
          <circle cx="260" cy="260" r="180" stroke="rgb(255 255 255 / 0.2)" />
          <circle cx="260" cy="260" r="240" stroke="rgb(255 255 255 / 0.12)" />
          <g className="orbit">
            <circle cx="260" cy="440" r="8" fill="#ffe17a" />
            <circle cx="380" cy="260" r="5" fill="#ffffff" />
          </g>
        </svg>

        <Reveal className="relative">
          <p className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-widest text-white/70 uppercase">
            <span className="h-px w-4 bg-current" />
            Contact
          </p>
          <h2 id="contact-h" className="text-[clamp(64px,10vw,128px)] leading-[0.95] font-semibold tracking-[-0.055em]">
            Say <span className="serif text-[1.05em]">hello.</span>
          </h2>
          <p className="mt-7 max-w-[34em] text-lg leading-relaxed text-white/85">
            I'm looking for Java Full Stack Developer and Software Developer roles. If you need someone who builds scalable,
            maintainable and user-focused applications, I'd be glad to connect.
          </p>

          <div className="mt-9 flex flex-wrap gap-2.5">
            <a href={`mailto:${profile.email}`} className="flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-accent-deep transition hover:bg-mark hover:text-ink">
              <Icon name="mail" /> {profile.email}
            </a>
            <button type="button" onClick={copy} className={outline}>
              <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy email"}
            </button>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={outline}>
              <Icon name="download" /> Resume
            </a>
            <button type="button" onClick={() => emit("bean:ask", "How do I contact him?")} className={outline}>
              Ask Bean
            </button>
          </div>

          <div className="mt-14 grid gap-6 border-t border-white/25 pt-7 sm:grid-cols-3">
            <Meta label="Now">Freelance developer & learner</Meta>
            <Meta label="Based in">Chennai, Tamil Nadu, India</Meta>
            <Meta label="Elsewhere">
              <span className="flex gap-4">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline underline-offset-4">
                  <Icon name="linkedin" /> LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline underline-offset-4">
                  <Icon name="github" /> GitHub
                </a>
              </span>
            </Meta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SWATCHES = [
  ["#1f4fd8", "Blue acts"],
  ["#e2611a", "Orange is Java"],
  ["#1c7f41", "Green is 200 OK"],
  ["#ffe17a", "Yellow is emphasis"],
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1240px] px-5 pt-20 pb-24 sm:px-8 lg:px-12 min-[1120px]:pb-10">
      <p aria-hidden className="text-[clamp(84px,19vw,250px)] leading-[0.82] font-semibold tracking-[-0.07em]">
        Gokul <span className="serif text-[1.1em] text-accent">B.</span>
      </p>
      <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Now</p>
          <p className="mt-2 text-sm leading-relaxed">
            <Mark>Going deeper into Spring Boot and React</Mark>, and looking for the right team.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Type</p>
          <p className="mt-2 text-sm leading-relaxed text-ink2">
            Geist for everything you read. <span className="serif text-lg">Instrument Serif</span> for the one word that matters.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Colour</p>
          <ul className="mt-2 space-y-1 text-sm text-ink2">
            {SWATCHES.map(([color, job]) => (
              <li key={color} className="flex items-center gap-2">
                <i className="size-3.5 rounded-full ring-1 ring-ink/10" style={{ background: color }} />
                {job}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Made with</p>
          <p className="mt-2 text-sm leading-relaxed text-ink2">React, Vite and Tailwind. Bean is scripted and only knows what is on this page.</p>
          <button type="button" onClick={() => emit("gift:open", null)} className="mt-3 flex items-center gap-2 rounded-full bg-java-soft px-4 py-2 text-sm font-semibold text-[#8a3808] transition hover:bg-java hover:text-white">
            <Icon name="gift" /> Open the gift card
          </button>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} Gokul B</span>
        <button type="button" onClick={() => scrollToId("top")} className="hover:text-ink">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
