import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import saoPaulo from "@/public/photos/sao-paulo-from-congonhas.webp";
import Link from "next/link";
import { Arrow, FeatureCard, SectionHeading } from "@/components/work";
import { features, links } from "@/lib/work";

import { ReforgeShowcase } from "@/components/reforge-showcase";

const signature = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"] });

const textLink = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-border-strong underline-offset-4 hover:decoration-current";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <header className="grid grid-cols-[1fr_6.25rem] items-center gap-x-4 gap-y-4 py-9 sm:grid-cols-[1fr_12rem] sm:gap-x-10 sm:py-14 lg:grid-cols-[1fr_16rem]">
        <h1 className={`${signature.className} col-span-2 text-[clamp(3.3rem,8.4vw,7rem)] leading-[.95] tracking-[-.035em] sm:col-span-1 sm:self-end`}>
          Bernardo <em className="text-[#245944] dark:text-[#a8d6b8]">Ferrari</em>
        </h1>
        <p className="max-w-[42ch] self-start text-base leading-relaxed text-muted sm:col-start-1 sm:row-start-2 sm:text-xl">
          I build software in Curitiba, Brazil. I make a Figma plugin that writes code
          and a calculator that hides a sine function under the 7 key.
        </p>
        <figure className="rotate-2 bg-[#fffaf0] p-1.5 pb-2 text-[#3b423b] shadow-[0_2px_9px_#0002] sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mr-3 sm:p-2.5">
          <Image src={saoPaulo} alt="São Paulo’s apartment towers seen from the air" sizes="(max-width: 639px) 96px, 240px" preload className="aspect-[5/4] w-full object-cover object-[50%_60%]" />
          <figcaption className="mt-1.5 text-center font-mono text-[10px] leading-tight sm:my-1.5 sm:text-xs">
            <a href="https://unsplash.com/photos/Y1WJpNoe7IM" className="hover:underline">My window seat · São Paulo</a>
          </figcaption>
        </figure>
      </header>

      <section id="reforge" aria-labelledby="reforge-title" className="scroll-mt-20 border-t border-border pt-7 pb-14 sm:pb-20">
        <h2 id="reforge-title" className="text-3xl font-medium tracking-tight">Kotlin Reforge</h2>
        <p className="mt-2 mb-6 max-w-prose leading-relaxed text-muted">
          My collection of open-source Android apps, from a scientific calculator to a Markdown notebook.
        </p>
        <ReforgeShowcase demosUrl={links.demos} />
        <p id="demos" className="mt-4 scroll-mt-20 text-sm text-muted">
          <a href={links.demos} className={textLink} target="_blank" rel="noopener noreferrer">
            More demos <Arrow />
          </a>
        </p>
      </section>

      <section aria-labelledby="tools" className="pb-14 sm:pb-20">
        <SectionHeading id="tools" title="Tools for developers">
          <Link href="/projects" className={textLink}>All projects →</Link>
        </SectionHeading>
        <div className="grid gap-10 md:grid-cols-2">
          {features.filter((feature) => feature.name === "Figma to Code" || feature.name === "Screenshot Studio").map((feature) => (
            <FeatureCard key={feature.name} feature={feature} />
          ))}
        </div>
      </section>

      <section aria-labelledby="contact">
        <SectionHeading id="contact" title="Contact" />
        <a href={`mailto:${links.email}`} className="text-xl font-medium tracking-tight underline decoration-border-strong underline-offset-4 sm:text-3xl">
          {links.email}
        </a>
      </section>
    </div>
  );
}
