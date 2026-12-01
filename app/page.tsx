import Link from "next/link";
import { Arrow, FeatureCard, SectionHeading } from "@/components/work";
import { features, links } from "@/lib/work";

import { ReforgeShowcase } from "@/components/reforge-showcase";

const textLink = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-border-strong underline-offset-4 hover:decoration-current";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <header className="py-10 sm:py-16">
        <h1 className="max-w-[20ch] text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.05em]">
          I make apps, and the tools to build them.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          I’m Bernardo, a software engineer in Brazil.
        </p>
      </header>

      <section id="reforge" aria-labelledby="reforge-title" className="scroll-mt-20 border-t border-border pt-7 pb-14 sm:pb-20">
        <h2 id="reforge-title" className="text-3xl font-medium tracking-tight">Kotlin Reforge</h2>
        <p className="mt-2 mb-6 max-w-prose leading-relaxed text-muted">
          My collection of open-source Android apps, from a scientific calculator to a Markdown notebook.
        </p>
        <ReforgeShowcase demosUrl={links.demos} />
        <p id="demos" className="mt-4 scroll-mt-20 text-sm text-muted">
          <a href={links.demos} className={textLink} target="_blank" rel="noopener noreferrer">
            Browse all my browser demos on GitHub Pages <Arrow />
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
