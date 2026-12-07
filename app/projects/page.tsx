import type { Metadata } from "next";
import Link from "next/link";
import ProjectsView from "@/components/ProjectsView";
import { site, projects } from "@/content/site";

export const metadata: Metadata = {
  title: `Case Studies & Projects | ${site.name}`,
  description: `Selected software, automation, AutoCAD, academic writing, and video production projects by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <div id="top" />
      <section className="container page-head">
        <span className="eyebrow" data-reveal>Case Studies</span>
        <h1 className="display display-md" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          Systems, drafts, and media built to <span className="accent">perform.</span>
        </h1>
        <p className="lead" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          Browse work across Web &amp; Automation, AutoCAD &amp; Infrastructure, Academic Solutions, and Video Editing. Filter by division below.
        </p>
      </section>

      <ProjectsView items={projects} />

      <section className="container cta">
        <h2 className="h2">Have a project in software, CAD, academic research, or video?</h2>
        <div className="row">
          <Link href="/#contact" className="btn btn-accent btn-lg">
            Start a project
          </Link>
          <Link href="/experience" className="btn btn-outline btn-lg">
            Explore our services
          </Link>
        </div>
      </section>
    </>
  );
}
