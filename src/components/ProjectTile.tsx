import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import ScrollReveal from "./ScrollReveal";

/**
 * ProjectTile — the one card used by the homepage and /projects.
 *
 * Both pages used to render their own copy and drifted apart: they disagreed
 * on which projects appear and on how many technology chips to show. Anything
 * that changes about how a project is presented changes here, once.
 */

interface ProjectTileProps {
  project: Project;
  /** Homepage omits the status badge; /projects shows it. */
  showStatus?: boolean;
  delay?: number;
  /** Above-the-fold tiles skip the scroll reveal. */
  immediate?: boolean;
}

// Fixed so a 5-item stack never reads differently on two pages because of a
// different slice length.
const TECH_CHIP_COUNT = 5;

export default function ProjectTile({
  project,
  showStatus = false,
  delay = 0,
  immediate = false,
}: ProjectTileProps) {
  const externalLinks = project.links.filter((l) => l.external);

  return (
    <ScrollReveal delay={delay} immediate={immediate}>
      <article className="group flex h-full flex-col border border-[var(--color-border)]">
        {project.screenshot && (
          <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-alt)]">
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              fill
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 540px"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col p-7">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[var(--color-accent)]">
              {project.category}
            </p>
            {showStatus && (
              <span className="shrink-0 border border-[var(--color-border)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[2px] text-[var(--color-text-muted)]">
                {project.status}
              </span>
            )}
          </div>

          {/* h2, not h3: on /projects this follows the page H1 directly
              (Lighthouse heading-order); on home it sits under the
              "Selected Work" H2, so it stays sequential there too. */}
          <h2 className="mb-3 text-xl font-bold">{project.name}</h2>

          <p className="mb-5 flex-1 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
            {project.oneLine}
          </p>

          <div className="mb-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, TECH_CHIP_COUNT).map((t) => (
              <span
                key={t}
                className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-alt)] px-[10px] py-[3px] text-[11px] text-[var(--color-text-muted)]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-block border-2 border-[var(--color-accent)] px-5 py-[10px] text-[11px] font-bold uppercase tracking-[2px] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent-btn)] hover:text-[var(--color-accent-btn-fg)]"
            >
              Case Study
            </Link>
            {externalLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-[var(--color-border)] px-5 py-[10px] text-[11px] font-bold uppercase tracking-[2px] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-text)] hover:text-[var(--color-text)]"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}
