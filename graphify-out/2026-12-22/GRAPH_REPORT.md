# Graph Report - nexus-cybernetics  (2026-12-22)

## Corpus Check
- 22 files · ~195,186 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .css 1, .stackdump 1)

## Summary
- 101 nodes · 172 edges · 12 communities (9 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ecf441b7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- page.js
- package.json
- Projects.js
- Hero.js
- dependencies
- devDependencies
- Navbar.js
- Experience.js
- layout.js
- Mohamed Musharaf — Portfolio
- next.config.mjs

## God Nodes (most connected - your core abstractions)
1. `Reveal()` - 14 edges
2. `Page()` - 10 edges
3. `Navbar()` - 7 edges
4. `site` - 7 edges
5. `Projects()` - 6 edges
6. `scripts` - 5 edges
7. `About()` - 4 edges
8. `Approach()` - 4 edges
9. `Contact()` - 4 edges
10. `Experience()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `Navbar()`  [EXTRACTED]
  app/page.js → components/layout/Navbar.js
- `Page()` --calls--> `Hero()`  [EXTRACTED]
  app/page.js → components/sections/Hero.js
- `Page()` --calls--> `Projects()`  [EXTRACTED]
  app/page.js → components/sections/Projects.js
- `Page()` --calls--> `Footer()`  [EXTRACTED]
  app/page.js → components/layout/Footer.js
- `Page()` --calls--> `About()`  [EXTRACTED]
  app/page.js → components/sections/About.js

## Import Cycles
- None detected.

## Communities (12 total, 3 thin omitted)

### Community 0 - "page.js"
Cohesion: 0.25
Nodes (12): Page(), Footer(), About(), Approach(), Contact(), Experience(), Skills(), getObserver() (+4 more)

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, scripts, build, dev, lint, start, type (+10 more)

### Community 2 - "Projects.js"
Cohesion: 0.33
Nodes (9): CompactProject(), FeaturedProject(), featuredProjects, isExternal(), moreProjects, ProjectLinks(), Projects(), TechList() (+1 more)

### Community 3 - "Hero.js"
Cohesion: 0.36
Nodes (8): ARC_LAYOUT, computedArcs, degToRad(), Hero(), polarToCart(), StatChip(), useCountUp(), lucide-react

### Community 4 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, lucide-react, next, postcss, react, react-dom, @tailwindcss/postcss

### Community 5 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, autoprefixer, tailwindcss, @types/node, @types/react, @types/react-dom, typescript

### Community 6 - "Navbar.js"
Cohesion: 0.48
Nodes (6): heroThreshold(), LogoIcon(), Navbar(), navHrefs, useActiveSection(), useScrolledPast()

### Community 9 - "layout.js"
Cohesion: 0.29
Nodes (4): jetbrainsMono, metadata, viewport, next

### Community 10 - "Mohamed Musharaf — Portfolio"
Cohesion: 0.50
Nodes (3): Customize, Mohamed Musharaf — Portfolio, Run locally

## Knowledge Gaps
- **9 isolated node(s):** `@tailwindcss/postcss`, `postcss`, `react-dom`, `@types/node`, `@types/react` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 44 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `page.js` to `package.json`, `Hero.js`, `Navbar.js`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **What connects `@tailwindcss/postcss`, `postcss`, `react-dom` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Hero.js` to `page.js`, `package.json`, `Projects.js`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Why does `next` connect `layout.js` to `package.json`, `Hero.js`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._