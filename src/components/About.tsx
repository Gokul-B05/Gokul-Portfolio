import type { ReactNode } from "react";
import photo from "@/assets/gokul.webp";
import { Mark, Reveal } from "./ui";

const K = ({ children }: { children: ReactNode }) => <span className="text-[#c792ea]">{children}</span>;
const T = ({ children }: { children: ReactNode }) => <span className="text-[#ffcb6b]">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-[#c3e88d]">{children}</span>;

export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="mx-auto max-w-[1240px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <div className="grid grid-cols-1 items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
        <Reveal className="mx-auto w-full max-w-[400px]">
          <figure className="group relative">
            <div className="overflow-hidden rounded-t-[220px] rounded-b-[32px] bg-[#7d7f83]">
              <img
                src={photo}
                alt="Gokul B, smiling, in a navy blazer and light blue shirt"
                width={640}
                height={729}
                className="aspect-[4/5] w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]"
              />
            </div>
            <span aria-hidden className="pointer-events-none absolute inset-x-6 top-[16%] bottom-[30%] border-[1.5px] border-accent bg-accent/[0.06] opacity-0 transition group-hover:opacity-100" />
            <span className="absolute bottom-24 -left-2 rounded-md bg-night px-2.5 py-1.5 font-mono text-[11px] text-white/60 shadow-lg sm:-left-5">
              <span className="text-[#e58bf0]">img</span>
              <span className="text-[#8ab4ff]">.gokul</span> · open to work
            </span>
            <figcaption className="absolute -right-2 bottom-7 flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-3 text-sm font-semibold shadow-xl sm:-right-5">
              <span className="live-dot" /> {`Chennai, India`}
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-widest text-muted uppercase">
              <span className="h-px w-4 bg-current opacity-70" />
              Who I am
            </p>
            <h2 id="about-h" className="text-[clamp(40px,5vw,68px)] leading-[1.02] font-semibold tracking-[-0.04em]">
              Behind the <span className="serif text-[1.08em]">code.</span>
            </h2>
            <p className="mt-6 text-[clamp(20px,2vw,25px)] leading-snug font-medium tracking-tight text-pretty">
              I'm a creative developer driven by the meeting point of <Mark>clean design and solid engineering.</Mark>
            </p>
            <p className="mt-4 max-w-[36em] leading-relaxed text-ink2">
              I'm a Computer Science graduate trained in Java full stack development. I want to contribute to real products,
              learn from a professional team and ship robust, maintainable code.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 overflow-hidden rounded-3xl bg-night text-white shadow-[0_30px_60px_-35px_rgb(15_16_19/0.8)]">
              <p className="flex items-center gap-2 border-b border-white/10 px-5 py-3 font-mono text-xs text-white/50">
                <span className="size-2 rounded-full bg-java" /> Gokul.java
              </p>
              <pre className="overflow-x-auto px-5 py-4 font-mono text-[12px] whitespace-pre-wrap sm:text-[12.5px] sm:whitespace-pre leading-[1.85] text-white/85">
                <K>public class</K> <T>Gokul</T> <K>implements</K> <T>FullStackDeveloper</T> {"{\n"}
                {"    "}<T>String</T> role  = <S>"Java Full Stack Developer"</S>;{"\n"}
                {"    "}<T>String</T> focus = <S>"Clean architecture &amp; UI"</S>;{"\n"}
                {"    "}<T>List</T>&lt;<T>String</T>&gt; stack = <T>List</T>.of({"\n"}
                {"        "}<S>"Java"</S>, <S>"Spring Boot"</S>, <S>"React.js"</S>,{"\n"}
                {"        "}<S>"PostgreSQL"</S>, <S>"REST APIs"</S>);{"\n"}
                {"    "}<K>boolean</K> openToWork = <K>true</K>;{"\n"}
                {"}"}
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
