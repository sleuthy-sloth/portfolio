# Chart — stevenkoehl.com (portfolio)

Stack: Next.js 16 static export (TypeScript, Tailwind CSS v4, Framer Motion), deployed to Cloudflare Workers static assets. Single site, no app/backend.

Top tasks (site that persuades):
1. Hiring manager / recruiter verifies Steven Koehl's engineering + software experience and downloads the resume PDF.
2. Visitor browses projects and opens a case study (Clivus, NeuralPulse, OpenNarrator, 92 AMXS Tracker, VerbaLibera).

Brand decisions (do not re-flag):
- Warm paper `#F2F0E9` + deep navy `#1F3864` (engineering), gold `#C5A66A` on midnight `#0d1b2a` (writing). Sharp corners, 2px-bordered rectangular buttons. Inter + Source Serif 4 + IBM Plex Mono.
- Dark mode is a real palette via `[data-theme="dark"]` (not inversion); navy flips to light steel blue for contrast.
- Display type at weight 900 (`font-black`) for page H1/H2s is the brand's voice on this persuasion site (e.g. error.tsx, not-found.tsx, ContactForm success heading). This is a site that persuades, not an app screen; 900 is kept deliberately. Accepted — not a heavy-weight tell. Revisit only if the brand changes.
- Stats `18+ / $35M / $7M / 800+ / 92%` are owner-supplied resume facts, repeated consistently on home, experience, and about. Home hedges them ("Each figure comes from a documented assignment"). Accepted — not invented-stat. Revisit only if the resume changes.

Accepted exceptions:
- Project screenshots in `ProjectTile` scale slightly on hover (`group-hover:scale-[1.03]` inside `overflow-hidden` in `src/components/ProjectTile.tsx:44`). Contained zoom on the image only, no layout shift, no card growth. Accepted hover-scale brand exception (detector hit at ProjectTile.tsx:44). The deleted `ProjectCard` is gone; this now applies to `ProjectTile` only.

Off limits:
- Do not change navigation structure, routes, or the navy/paper/gold identity without asking.
- Do not add dependencies. Keep business logic/data flow/analytics unchanged.
- Copy rewrites must be listed in the report's Rewritten section.

Visits: on
