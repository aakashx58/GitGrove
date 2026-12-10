<p align="center">
  <img src="public/assets/aistudio/logo_96c0cd03.png" alt="GitGrove Logo" width="180" />
</p>

# GitGrove

Fetch any public GitHub username and transform their daily contribution calendar into an interactive botanical garden. 

## Features

- **Landing Showcase & Direct Launch**: Opens on a dedicated overview page (`/`) with an interactive seasonal preview and quick-launch bar that transitions straight into the product (`/garden`).
- **Live GitHub Lookup**: Fetches public profile details, recent source repositories, and exact daily contribution counts via a server-side Next.js API route (`/api/garden`).
- **Dual Garden Views**: Switch between a 2.5D **Isometric Garden** diorama and a top-down **Botanical Map** grid.
- **Four Seasonal Biomes**: Explore **Spring Meadow**, **Summer Canopy**, **Autumn Orchard**, and **Winter Conservatory**, each mapping contribution levels `0–4` to distinct flora stages.
- **Interactive Tile Inspector**: Hover or select any soil tile to view the exact date, contribution count, and growth stage.
- **Yearly Filtering & Analytics**: Browse the last 12 months or individual calendar years, view streaks, peak harvest day, monthly bloom cadence, and recently updated repositories.
- **PNG Poster Export**: Export a high-resolution PNG snapshot of the active garden, profile summary, and contribution metrics.
- **Light & Obsidian Dark Themes**: Toggle between light and obsidian dark themes from the header, with both theme preference and recent username history saved locally in `localStorage`.

## Tech Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons & Motion**: `lucide-react` and `motion/react`

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or bun)

### Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint checks

### Environment Variables

Public GitHub data works out of the box without credentials. To raise GitHub REST API rate limits for profile and repository lookups, you can optionally set a personal access token in `.env.local`:

```env
GITHUB_TOKEN="your_github_personal_access_token"
```

## Debugging in VS Code

A `.vscode/launch.json` configuration is included with three presets:

- **Next.js: debug server-side** — Debug API routes and Server Components via Node terminal
- **Next.js: debug client-side** — Attach Chrome debugger to `http://localhost:3000`
- **Next.js: debug full stack** — Launch the Next.js server on port `3000` and automatically attach Chrome when ready

## Project Structure (Clean Architecture + MVC)

```text
app/                                       # Next.js App Router (Delivery & HTTP Controllers)
  api/garden/route.ts                      # Thin HTTP controller delegating to GetGardenUseCase
  garden/page.tsx                          # Product workspace route (/garden) with query support
  favicon.ico                              # Multi-resolution site icon generated from logo
  globals.css                              # Tailwind CSS v4 config, typography, and sway animation
  layout.tsx                               # Root layout, Plus Jakarta Sans, ThemeProvider, metadata
  page.tsx                                 # Landing page entry route (/)

src/
  domain/garden/                           # Core Domain (Zero framework dependencies)
    constants.ts                           # Biome palettes, swatches, regex, and calendar labels
    entities.ts                            # Core entities, value types, and view contracts
    metrics.ts                             # Pure streak, date, and monthly analytics calculators
    validation.ts                          # Shared DRY username & year validators (client + server)
  application/garden/                      # Application Use Cases & Repository Ports
    get-garden.usecase.ts                  # Orchestrates validation, data fetch, and domain metrics
    ports.ts                               # IGardenRepository contract and GardenRepositoryError
  infrastructure/                          # External Gateways & Browser Services
    browser/
      garden-export.service.ts             # Offscreen Canvas PNG poster exporter
      garden-storage.ts                    # localStorage persistence for searches & theme
    github/
      github-contributions.parser.ts       # GitHub HTML contribution graph parser
      github.repository.ts                 # GitHubGardenRepository implementing IGardenRepository
  presentation/                            # MVC Presentation Layer
    components/ui/                         # Reusable DRY UI primitives
      Button.tsx                           # Accessible tactile button variants & sizes
      SegmentedControl.tsx                 # Generic keyboard-accessible segmented group
      SurfaceCard.tsx                      # Shared surface container & header layout
    controllers/
      useGardenController.ts               # MVC controller hook (cache, abort, state, actions)
    providers/
      ThemeProvider.tsx                    # Shared light/obsidian dark theme context
    views/
      GitGroveView.tsx                     # Product MVC view shell (/garden)
      LandingView.tsx                      # Landing page view shell (/)
      garden/
        GardenCanvas.tsx                   # Memoized 2.5D Isometric courtyard & Botanical Map SVG
        GardenEmptyState.tsx               # Empty state & loading skeleton views
        GardenFlora.tsx                    # Memoized deterministic Level 0-4 seasonal flora artwork
        GardenFooter.tsx                   # Scenic botanical meadow backdrop & glass cards
        GardenHeader.tsx                   # Sticky scroll-aware header & export/theme controls
        GardenProfileBanner.tsx            # Profile card, year selector, & 4-metric KPI strip
        GardenSearchHero.tsx               # Hero headline, required lookup form, & recent history
        GardenWorkspace.tsx                # View/biome toolbar, tile inspector, & species guide
        MonthlyCadencePanel.tsx            # Monthly summary strip, inspector, & bar chart
        RepositoriesPanel.tsx              # Recently cultivated public repositories list
      landing/
        LandingCapabilities.tsx            # Asymmetric bento grid of product capabilities & biomes
        LandingGardenShowcase.tsx          # Interactive 12x7 isometric diorama hero preview
        LandingHeader.tsx                  # Landing page 3-zone header & Open Garden CTA
        LandingHero.tsx                    # Split hero, quick username launcher, & 4-col spec strip
        LandingWorkflow.tsx                # Numbered 3-step workflow & conversion CTA
  shared/
    utils.ts                               # Shared Tailwind class merging helper (cn)

public/
  assets/
    footer-meadow.jpg                      # Scenic four-season botanical valley backdrop
    aistudio/logo_96c0cd03.png             # Brand emblem asset
```
