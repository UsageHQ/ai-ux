# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an open-source documentation site for AI UX patterns, built with Next.js and Nextra theme. The site provides curated UX patterns for building AI-powered products, organized around the core interaction flow: Getting Context → Intermediary Processing → Presenting Results, with supportive blocks for Version Control, Monetization, and Usage Control.

## Common Commands

```bash
# Development
npm run dev          # Start development server at http://localhost:3000

# Production
npm run build        # Build the application for production
npm run start        # Start production server
```

## Architecture Overview

### Framework Stack
- **Next.js 16**: React framework with SSG capabilities
- **Nextra**: Documentation theme built on Next.js
- **TypeScript**: Type safety with relaxed strict mode
- **Tailwind CSS**: Utility-first CSS framework
- **React 18**: UI library

### Directory Structure
```
├── pages/                    # MDX content pages (Nextra routing)
│   ├── _app.tsx             # Global app wrapper with Google Analytics
│   ├── _meta.json           # Navigation structure
│   ├── index.mdx            # Homepage content
│   └── [pattern-folders]/   # UX pattern documentation
├── components/              # React components
│   ├── icons/              # SVG icons (processed by SVGR)
│   ├── intro-card.tsx      # Pattern introduction cards
│   ├── layout.tsx          # Main layout wrapper
│   ├── structure-chart.tsx # AI interaction flow visualization
│   └── sample-ui.tsx       # UI pattern demonstrations
├── assets/                 # Static images and media files
├── theme.config.jsx        # Nextra theme configuration
└── global.css             # Global styles
```

### Key Architecture Patterns

**Content Management**: Uses Nextra's file-based routing where `.mdx` files in `pages/` become routes. Navigation structure defined in `_meta.json` files.

**Component System**: Custom React components for documentation features:
- `IntroCard`: Pattern preview cards with images and descriptions
- `StructureChart`: Interactive visualization of AI interaction flows
- `RefLink`: External reference links with consistent styling
- `SampleUI`: Interactive UI pattern demonstrations

**Path Resolution**: TypeScript path mapping configured for clean imports:
- `@components/*` → `components/*`
- `@assets/*` → `assets/*`
- `@/*` → `./*`

**SVG Processing**: Custom webpack configuration processes SVG icons in `components/icons/` through SVGR for React component usage.

**Analytics Integration**: Google Analytics (G-9X0JZENRVR) integrated via Next.js Script component in `_app.tsx`.

## Development Workflow

### Content Editing
- MDX files in `pages/` contain pattern documentation
- Each pattern folder has `_meta.json` for navigation ordering
- Images referenced from `assets/` directory
- Use Nextra components like `<Callout>` for enhanced content

### Component Development
- Follow existing TypeScript patterns with relaxed strict mode
- Use Tailwind CSS classes for styling
- Import icons from `@components/icons` as React components
- Components should accept standard React props and children

### Theme Customization
- Main theme configuration in `theme.config.jsx`
- Custom layout wrapper in `components/layout.tsx`
- Global styles in `global.css`
- Social card generated at build time by `app/og/route.tsx`, served at `/og`

## Code Patterns

**Import Conventions**:
```typescript
import { ComponentName } from '@components/component-name';
import ImageAsset from '@assets/image-name.webp';
```

**MDX Content Structure**:
```mdx
import { SampleUI } from '@components/sample-ui';

# Pattern Name

Description of the pattern...

<SampleUI pattern="pattern-name" />
```

**Component Patterns**:
```typescript
interface ComponentProps {
  children: React.ReactNode;
  // other props
}

const Component: React.FC<ComponentProps> = ({ children, ...props }) => {
  return <div>{children}</div>;
};
```