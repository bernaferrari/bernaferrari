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
      <section className="grid items-center gap-8 pt-8 pb-14 sm:pt-12 md:grid-cols-[1fr_1.05fr] md:gap-12 md:pb-20">
        <div>
          <h1 className="max-w-[12ch] text-[clamp(2.8rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.055em]">
            I make apps, and the tools to build them.
          </h1>
          <p className="mt-5 max-w-[39ch] text-lg leading-relaxed text-muted">
            I’m Bernardo, a software engineer in Brazil. I rebuild open-source Android apps
            and make tools for people who design and code.
          </p>
          <a href={links.demos} className={`mt-4 ${textLink}`}>
            Browse my app demos <Arrow />
          </a>
        </div>

        <figure className="relative isolate overflow-hidden rounded-2xl bg-[#ffe691] text-[#382c17]">
          <figcaption className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Calcula</h2>
              <p className="mt-1 text-sm">Flick the 7 key up for sine.</p>
            </div>
            <a href={`${links.demos}calcula/`} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#382c17] px-4 text-sm font-medium text-white hover:bg-[#514025] focus-visible:outline-[#382c17]">
              Try Calcula <Arrow />
            </a>
          </figcaption>
          <div className="relative mx-auto mt-1 aspect-[1.08] w-[78%] max-w-[22rem]">
            <Image src={calculaKeypadImage} alt="Calcula’s 7 key lifted above the keypad, revealing its sine function" width={720} height={890} preload sizes="(max-width: 767px) 80vw, 384px" className="absolute top-0 w-full drop-shadow-[0_8px_14px_rgba(78,54,14,0.22)]" />
          </div>
        </figure>
      </section>

      <section aria-labelledby="reforge" className="grid items-center gap-6 border-t border-border py-10 md:grid-cols-[1fr_1.05fr] md:gap-12 md:py-16">
        <div>
          <h2 id="reforge" className="text-3xl font-medium tracking-tight sm:text-4xl">Kotlin Reforge</h2>
          <p className="mt-4 max-w-[39ch] leading-relaxed text-muted">
            Six Android apps rebuilt in Kotlin, plus two new ones. For Wordkeep, I redesigned
            Markor’s Markdown editor around the same plain-text files.
          </p>
          <a href={links.reforge} className={`mt-4 ${textLink}`}>Explore all eight apps <Arrow /></a>
        </div>
        <Image src={wordkeepComparisonImage} width={1090} height={1030} sizes="(max-width: 767px) 90vw, 520px"
          alt="A recipe in Markor’s dark text editor beside a travel checklist in Wordkeep’s redesigned editor"
          className="mx-auto w-full max-w-[27rem] rounded-xl" />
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
