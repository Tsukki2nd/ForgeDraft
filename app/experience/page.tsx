import type { Metadata } from "next";
import Link from "next/link";
import ExperienceView from "@/components/ExperienceView";
import { site, services } from "@/content/site";

export const metadata: Metadata = {
  title: `Services & Capabilities | ${site.name}`,
  description: `Core studio divisions at ${site.name}: Web & App Development, AutoCAD Drafting, Workflow Automation, Academic Writing Solutions, and Video Editing.`,
};

export default function ServicesPage() {
  return (
    <>
      <div id="top" />
      <section className="container page-head">
        <span className="eyebrow" data-reveal>Services &amp; Capabilities</span>
        <h1 className="display display-md" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          Five specialized divisions, one <span className="accent">unified studio.</span>
        </h1>
        <p className="lead" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          From full-stack software and n8n workflow automation to precision AutoCAD schematics, academic research structuring, and commercial video editing—we turn operational and creative requirements into reliable deliverables.
        </p>
      </section>

      <ExperienceView items={services} />

      <section className="container cta" data-reveal>
        <h2 className="h2">Ready to scope your project with ForgeDraft Solutions?</h2>
        <div className="row">
          <Link href="/projects" className="btn btn-outline btn-lg">
            View case studies
          </Link>
          <Link href="/#contact" className="btn btn-accent btn-lg">
            Request a quote
          </Link>
        </div>
      </section>
    </>
  );
}
