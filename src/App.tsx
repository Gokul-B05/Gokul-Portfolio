import { About } from "@/components/About";
import { Bean } from "@/components/Bean";
import { CaseViewer } from "@/components/CaseViewer";
import { Contact, Footer } from "@/components/Contact";
import { GiftWrap } from "@/components/GiftWrap";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Path } from "@/components/Path";
import { Stack } from "@/components/Stack";
import { Values } from "@/components/Values";
import { Work } from "@/components/Work";

export default function App() {
  return (
    <div className="overflow-x-clip">
      <a href="#work" className="sr-only z-[100] rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to the work
      </a>
      <Header />
      <Bean />
      <main>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Values />
        <Path />
        <Contact />
      </main>
      <Footer />
      <CaseViewer />
      <GiftWrap />
    </div>
  );
}
