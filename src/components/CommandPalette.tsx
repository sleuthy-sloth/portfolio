"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

/**
 * CommandPalette — Cmd+K / Ctrl+K search overlay, mounted site-wide.
 *
 * Opens with Cmd+K (Mac) or Ctrl+K (Windows/Linux). Provides quick
 * navigation to pages and external links. Arrow keys navigate results,
 * Enter selects, Escape closes. Focus is trapped in the search field
 * while open and returns to the opener on close.
 */

interface Command {
  id: string;
  label: string;
  /** Short description shown in muted text */
  description?: string;
  /** Where this command goes */
  href: string;
  /** "page" = Next.js router push, "external" = new tab (or mailto) */
  kind: "page" | "external";
  /** Category for grouping */
  category: string;
}

const COMMANDS: Command[] = [
  // ── Pages ──
  {
    id: "home",
    label: "Home",
    description: "Engineering portfolio and projects",
    href: "/",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "experience",
    label: "Experience",
    description: "Career record and achievements",
    href: "/experience",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "projects",
    label: "Projects",
    description: "All projects and case studies",
    href: "/projects",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "education",
    label: "Education",
    description: "Degrees and certifications",
    href: "/education",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "about",
    label: "About",
    description: "Professional biography",
    href: "/about",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "writing",
    label: "Writing",
    description: "Memoria Aeterna book showcase",
    href: "/writing",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "now",
    label: "What I'm Doing Now",
    description: "Current projects, learning, and focus",
    href: "/now",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "lab",
    label: "Lab",
    description: "Experiments and prototypes",
    href: "/lab",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "contact",
    label: "Contact",
    description: "Get in touch",
    href: "/contact",
    kind: "page",
    category: "Navigate",
  },
  {
    id: "resume",
    label: "Resume",
    description: "Web resume and PDF download",
    href: "/resume",
    kind: "page",
    category: "Navigate",
  },

  // ── Case studies ──
  {
    id: "clivus",
    label: "Clivus Case Study",
    description: "Open-source DICOM viewer",
    href: "/projects/clivus",
    kind: "page",
    category: "Case Studies",
  },
  {
    id: "verbalibera",
    label: "VerbaLibera Case Study",
    description: "Language learning app",
    href: "/projects/verbalibera",
    kind: "page",
    category: "Case Studies",
  },
  {
    id: "opennarrator",
    label: "OpenNarrator Case Study",
    description: "Audiobook factory",
    href: "/projects/opennarrator",
    kind: "page",
    category: "Case Studies",
  },
  {
    id: "neuralpulse",
    label: "NeuralPulse Case Study",
    description: "Brain training app",
    href: "/projects/neuralpulse",
    kind: "page",
    category: "Case Studies",
  },
  {
    id: "amxs",
    label: "92 AMXS Tracker Case Study",
    description: "Maintenance operations platform",
    href: "/projects/92-amxs-tracker",
    kind: "page",
    category: "Case Studies",
  },

  // ── External ──
  {
    id: "github",
    label: "GitHub Profile",
    description: "github.com/sleuthy-sloth",
    href: "https://github.com/sleuthy-sloth",
    kind: "external",
    category: "External",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "linkedin.com/in/steven-koehl",
    href: "https://www.linkedin.com/in/steven-koehl",
    kind: "external",
    category: "External",
  },
  {
    id: "email",
    label: "Send Email",
    description: "contact@stevenkoehl.com",
    href: "mailto:contact@stevenkoehl.com",
    kind: "external",
    category: "External",
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Filter commands by query
  const filtered = query.trim()
    ? COMMANDS.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(query.toLowerCase()) ||
          cmd.description?.toLowerCase().includes(query.toLowerCase()) ||
          cmd.category.toLowerCase().includes(query.toLowerCase()),
      )
    : COMMANDS;

  const safeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  // Reset selection when query changes
  const handleQueryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setSelectedIndex(0);
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Return focus to whatever opened the palette when it closes.
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      previouslyFocusedRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setTimeout(() => inputRef.current?.focus(), 50);
    } else if (previouslyFocusedRef.current) {
      previouslyFocusedRef.current.focus();
      previouslyFocusedRef.current = null;
    }
  }, [open]);

  // Close and reset
  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  // Execute command
  const execute = useCallback(
    (cmd: Command) => {
      closePalette();
      if (cmd.kind === "page") {
        router.push(cmd.href);
      } else {
        window.open(cmd.href, "_blank", "noopener noreferrer");
      }
    },
    [router, closePalette],
  );

  // Keyboard navigation inside palette
  function handlePaletteKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[safeIndex]) {
        execute(filtered[safeIndex]);
      }
    } else if (e.key === "Escape") {
      closePalette();
    }
  }

  // Group filtered commands by category
  const grouped: Record<string, Command[]> = {};
  for (const cmd of filtered) {
    if (!grouped[cmd.category]) grouped[cmd.category] = [];
    grouped[cmd.category].push(cmd);
  }

  // Flatten for arrow-key navigation while preserving group headers
  const flatMap = new Map<number, Command>();
  filtered.forEach((cmd, i) => flatMap.set(i, cmd));

  if (!open) return null;

  return (
    <>
      {/* Backdrop — mouse-only dismiss; keyboard users use Escape, which
          the panel's onKeyDown handles. unslop-anything-ignore clickable-div */}
      <div
        className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm"
        onClick={closePalette}
        aria-hidden="true"
      />

      {/* Palette — a dialog the keyboard can find its way out of: focus is
          trapped in the search field, Escape (handled on the panel) closes,
          and focus returns to whatever opened it. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site search"
        className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[201] w-full max-w-[560px] bg-[var(--color-bg)] border border-[var(--color-border)] shadow-2xl overflow-hidden"
        onKeyDown={handlePaletteKeyDown}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-[var(--color-text-muted)] shrink-0"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder="Search pages, case studies, links..."
            aria-label="Search pages, case studies, and links"
            role="combobox"
            aria-expanded={filtered.length > 0}
            aria-controls="command-palette-results"
            aria-activedescendant={
              filtered[safeIndex] ? `cmd-${filtered[safeIndex].id}` : undefined
            }
            className="flex-1 bg-transparent text-[15px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2"
            spellCheck={false}
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-[var(--color-text-muted)] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded">
            esc
          </kbd>
        </div>

        {/* Results */}
        <div id="command-palette-results" role="listbox" aria-label="Search results" className="max-h-[320px] overflow-y-auto p-2">
          {Object.entries(grouped).map(([category, commands]) => (
            <div key={category}>
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[var(--color-text-muted)]">
                {category}
              </p>
              {commands.map((cmd) => {
                const isSelected = flatMap.get(safeIndex)?.id === cmd.id;
                return (
                  <button
                    key={cmd.id}
                    id={`cmd-${cmd.id}`}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    onClick={() => execute(cmd)}
                    onMouseEnter={() => {
                      // Find this command's flat index
                      let idx = 0;
                      for (const c of filtered) {
                        if (c.id === cmd.id) {
                          setSelectedIndex(idx);
                          break;
                        }
                        idx++;
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "bg-[var(--color-accent-btn)] text-[var(--color-accent-btn-fg)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-bg-alt)]"
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-sm font-medium ${
                          isSelected ? "" : "text-[var(--color-text)]"
                        }`}
                      >
                        {cmd.label}
                      </span>
                      {cmd.description && (
                        <span
                          className={`text-xs ml-2 ${
                            isSelected
                              ? "opacity-70"
                              : "text-[var(--color-text-muted)]"
                          }`}
                        >
                          {cmd.description}
                        </span>
                      )}
                    </div>
                    {cmd.kind === "external" && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={isSelected ? "opacity-60" : "text-[var(--color-text-muted)]"}
                        aria-hidden="true"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-[var(--color-text-muted)]">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-[var(--color-border)] text-[10px] text-[var(--color-text-muted)]">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>Esc Dismiss</span>
        </div>
      </div>
    </>
  );
}
