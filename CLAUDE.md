# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Finance Agent (finagen-front) is an AI-powered personal finance demo PWA application. It demonstrates personalized financial services through a card-based UI for bank app users, with the target being financial institutions as potential clients.

## Development Commands

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # TypeScript check + Vite production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 7
- **State**: Zustand (client), TanStack Query (server)
- **Styling**: TailwindCSS 4 with @tailwindcss/vite plugin
- **UI**: Radix UI primitives (avatar, dropdown, progress, tabs, tooltip)
- **PWA**: vite-plugin-pwa with Workbox

## Architecture

### Path Aliases
Use `@/` for imports from `src/` (configured in tsconfig.app.json and vite.config.ts)

### Directory Structure
```
src/
├── components/
│   ├── cards/        # Card components (AlertBanner, AssetCard, etc.)
│   ├── persona/      # Persona-specific screens and components
│   ├── layout/       # Layout components (Header)
│   └── ui/           # Reusable UI primitives (Button, Badge, Card, etc.)
├── services/mock/    # Mock data and API responses
├── stores/           # Zustand stores
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
├── utils/            # Utility functions (cn for classnames)
└── constants/        # Constants
```

### Component Patterns
- UI components use `class-variance-authority` for variant styling
- `cn()` utility (from `@/utils/cn`) merges Tailwind classes via `clsx` + `tailwind-merge`
- Components are exported via barrel files (`index.ts`) in each directory

### Design System
- Primary Blue: #366DFE
- Purple: #8B5CF6
- Pink: #EC4899
- Success Green: #10B981
- Warning Red: #EF4444
- Border radius: 16px for cards
- Mobile-first: max-width 433px container

### Mock-First Development
API services in `src/services/mock/` define mock data structures that match expected backend API specs. Frontend defines the API contract first.

### Persona System
The app uses 5 user personas (P1-P5) that determine which cards are displayed and their ordering. Persona selection dynamically changes the card composition.
