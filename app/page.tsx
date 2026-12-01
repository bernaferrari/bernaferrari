import calculaKeypadImage from "@/public/work/calcula-keypad.webp";
import wordkeepComparisonImage from "@/public/work/wordkeep-comparison.webp";

import Image from "next/image";
import Link from "next/link";
import { Arrow, FeatureCard, ProjectTiles, SectionHeading } from "@/components/work";
import { demos, features, links } from "@/lib/work";

const textLink = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-border-strong underline-offset-4 hover:decoration-current";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <header className="py-10 sm:py-16">
        <h1 className="max-w-[20ch] text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.05em]">
          I make apps, and the tools to build them.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          I’m Bernardo, a software engineer in Brazil working on open-source apps and developer tools.
        </p>
      </header>

      <section id="reforge" aria-labelledby="reforge-title" className="scroll-mt-20 border-t border-border pt-7 pb-14 sm:pb-20">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <div>
            <h2 id="reforge-title" className="text-3xl font-medium tracking-tight">Kotlin Reforge</h2>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">
              Open-source Android apps I’ve rebuilt in Kotlin, alongside a few I started from scratch.
            </p>
          </div>
          <a href={links.reforge} className={textLink}>Explore the collection <Arrow /></a>
        </div>

        <div className="grid gap-7 sm:grid-cols-2">
          <article>
            <div className="relative isolate aspect-[2/1] overflow-hidden rounded-xl bg-[#ffe691]">
              <Image src={calculaKeypadImage} alt="Calcula’s 7 key lifted to reveal the sine shortcut" preload
                sizes="(max-width: 639px) 76vw, 360px"
                className="absolute top-[-28%] left-1/2 w-[68%] -translate-x-1/2 drop-shadow-[0_8px_14px_rgba(78,54,14,0.22)]" />
            </div>
            <h3 className="mt-3">
              <a href={`${links.demos}calcula/`} className="inline-flex min-h-11 items-center gap-2 text-xl font-medium tracking-tight hover:underline">
                Try Calcula <Arrow />
              </a>
            </h3>
            <p className="text-sm leading-relaxed text-muted">A scientific calculator. Flick the 7 key up for sine.</p>
          </article>
          <article>
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-[#f4ecdf]">
              <Image src={wordkeepComparisonImage} alt="Markor’s Markdown editor beside the redesigned Wordkeep editor"
                fill sizes="(max-width: 639px) 90vw, 520px" className="object-contain" />
            </div>
            <h3 className="mt-3">
              <a href={`${links.demos}wordkeep/`} className="inline-flex min-h-11 items-center gap-2 text-xl font-medium tracking-tight hover:underline">
                Try Wordkeep <Arrow />
              </a>
            </h3>
            <p className="text-sm leading-relaxed text-muted">Markor’s Markdown notebook, redesigned around the same plain-text files.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="demos" className="pb-14 sm:pb-20">
        <SectionHeading id="demos" title="Try in your browser">
          <a href={links.demos} className={textLink}>All demos <Arrow /></a>
        </SectionHeading>
        <ProjectTiles projects={demos} />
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
