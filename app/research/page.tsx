import type { Metadata } from "next";
import { Arrow, PaperCards } from "@/components/work";
import { publications } from "@/lib/publications";
import { links } from "@/lib/work";

export const metadata: Metadata = {
  title: "Research",
  description: "Publications on human-computer interaction by Bernardo Ferrari.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-medium tracking-tight">Research</h1>
      <a href={links.scholar} className="my-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">
        Google Scholar <Arrow />
      </a>
      <PaperCards publications={publications} />
    </div>
  );
}
