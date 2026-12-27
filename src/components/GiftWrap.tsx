import { useEffect, useMemo, useState } from "react";
import { gift, profile } from "@/data/profile";
import photo from "@/assets/gokul.webp";
import { useAppEvent } from "@/events";
import { cn } from "@/utils/cn";

function readLink() {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from")?.trim().slice(0, 40);
  return { auto: params.has("gift") || !!from, from: from || gift.from };
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        time: 2.4 + Math.random() * 2,
        drift: (Math.random() - 0.5) * 180,
        color: ["#ffe17a", "#e2611a", "#1f4fd8", "#3aa865", "#ffffff"][i % 5],
        round: i % 3 === 0,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className={cn("confetti", p.round ? "size-2 rounded-full" : "h-3 w-1.5 rounded-sm")}
          style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.time}s`, ["--dx" as string]: `${p.drift}px` }}
        />
      ))}
    </div>
  );
}

function Box({ opening }: { opening: boolean }) {
  return (
    <svg viewBox="0 0 220 220" className="size-56 overflow-visible" aria-hidden>
      <rect x="38" y="96" width="144" height="108" rx="12" fill="#e2611a" />
      <rect x="98" y="96" width="24" height="108" fill="#ffe17a" />
      <g
        style={{
          transform: opening ? "translate(24px,-90px) rotate(18deg)" : "none",
          opacity: opening ? 0 : 1,
          transformOrigin: "110px 80px",
          transition: "transform .6s cubic-bezier(.34,1.56,.64,1), opacity .6s ease .15s",
        }}
      >
        <rect x="28" y="68" width="164" height="36" rx="10" fill="#f57a33" />
        <rect x="96" y="68" width="28" height="36" fill="#ffe17a" />
        <path d="M110 68C96 34 62 34 68 54c4 13 24 15 42 14ZM110 68c14-34 48-34 42-14-4 13-24 15-42 14Z" fill="none" stroke="#ffe17a" strokeWidth="11" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function GiftWrap() {
  const [link] = useState(readLink);
  const [open, setOpen] = useState(link.auto);
  const [stage, setStage] = useState<"wrapped" | "opening" | "card">("wrapped");

  useAppEvent("gift:open", () => {
    setStage("wrapped");
    setOpen(true);
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (stage !== "opening") return;
    const t = window.setTimeout(() => setStage("card"), 650);
    return () => window.clearTimeout(t);
  }, [stage]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={`A gift for ${profile.first}`} className="fade-in fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[radial-gradient(90%_90%_at_50%_30%,#22263a,#0b0c10)] p-5">
      {stage === "card" && <Confetti />}
      {stage !== "card" ? (
        <div className="flex flex-col items-center text-center text-white">
          <p className="font-mono text-xs tracking-[0.3em] text-white/55 uppercase">Delivery for</p>
          <p className="serif mt-2 text-7xl">{profile.first}</p>
          <div className={cn("mt-4", stage === "wrapped" && "wiggle")}>
            <Box opening={stage === "opening"} />
          </div>
          <button type="button" autoFocus onClick={() => setStage("opening")} className="mt-8 h-13 rounded-full bg-white px-8 font-semibold text-night transition hover:bg-mark active:scale-95">
            Unwrap it
          </button>
          <button type="button" onClick={() => setOpen(false)} className="mt-3 text-sm text-white/55 hover:text-white">
            Skip
          </button>
        </div>
      ) : (
        <div className="pop-in relative w-full max-w-md rounded-[32px] bg-white p-8 text-center shadow-2xl sm:p-10">
          <img src={photo} alt={profile.name} className="mx-auto size-24 rounded-full object-cover object-top ring-4 ring-mark" />
          <p className="serif mt-5 text-5xl">Hey {profile.first},</p>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-ink2">{gift.message}</p>
          <p className="serif mt-5 text-3xl text-accent">— {link.from}</p>
          <button type="button" autoFocus onClick={() => setOpen(false)} className="mt-8 h-13 w-full rounded-full bg-ink font-semibold text-white transition hover:bg-accent">
            See your new portfolio →
          </button>
        </div>
      )}
    </div>
  );
}
