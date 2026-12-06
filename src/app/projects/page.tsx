import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectTile from "@/components/ProjectTile";
import type { Metadata } from "next";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects — Steven Koehl",
  description:
    "Software projects, engineering and operational systems, AI and automation work, and open-source contributions by Steven Koehl.",
};

const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/education", label: "Education" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
];

export default function ProjectsPage() {
  return (
    <>
      <Nav links={primaryNav} resumeHref="/resume" />

      <main className="flex-1" id="main-content">
        <section className="px-6 pt-[calc(var(--nav-height)+64px)] pb-24">
          <div className="mx-auto max-w-[1100px]">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[3px] text-[var(--color-accent)] mb-5">
                Projects
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-[clamp(32px,5vw,52px)] font-black tracking-[-1px] mb-6">
                Portfolio index
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-[17px] text-[var(--color-text-muted)] max-w-[720px] leading-relaxed mb-12">
                Software projects, engineering and operational systems, AI and automation work, and open-source contributions. Each project has a case study describing the problem, approach, challenges, and results.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((p, i) => (
                <ProjectTile key={p.slug} project={p} showStatus delay={i * 0.06} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
