<!--
Sync Impact Report
==================
Version change: [template] → 1.0.0
Modified principles: N/A (initial ratification)
Added sections: Design Standards, DevOps Showcase
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ (Constitution Check gates filled)
  - .specify/templates/spec-template.md ✅ (no structural changes needed)
  - .specify/templates/tasks-template.md ✅ (no principle-driven task type changes)
Follow-up TODOs: None
-->

# DevOps Junior Resume Site Constitution

## Core Principles

### I. Unique Identity (NON-NEGOTIABLE)
The site MUST avoid generic "AI slop" aesthetics. Every design decision must demonstrate intentionality: custom typography, distinctive color palettes, and purposeful layout. No Inter/Roboto/Arial default stacks; no purple gradients on white; no cookie-cutter templates. The resume site MUST feel handcrafted and memorable so it stands out to recruiters and hiring managers.

### II. Animated Interactions
Interactive elements MUST be animated. Primary buttons, CTAs, links, and navigation MUST have smooth, performant animations (hover, focus, active states). Use CSS transitions or keyframes; avoid JavaScript-driven animations for simple state changes. Animations MUST respect `prefers-reduced-motion` for accessibility. Purpose: demonstrate attention to UX and technical polish.

### III. Awesome Code Quality
Code MUST be clean, semantic, and maintainable. HTML: valid, accessible (ARIA, landmarks, contrast). CSS: no magic numbers; use variables for theming; avoid specificity wars. JavaScript: minimal, declarative; no unnecessary frameworks unless justified. Performance: no layout thrash; lazy-load assets; Core Web Vitals compliant. The codebase itself serves as a portfolio of engineering standards.

### IV. DevOps Junior Showcase
The site MUST explicitly demonstrate DevOps Junior skills: CI/CD mention or links (GitHub Actions, GitLab CI), containerization (Docker), infrastructure awareness (e.g., deployment notes), and version control hygiene. Structure and deployment approach MUST be documented (Dockerfile, docker-compose, or clear static hosting instructions). The site is both resume content and proof of capability.

### V. Simplicity & Focus
Start minimal; add complexity only when justified. YAGNI: no over-engineering. The primary goal is a compelling resume presentation with animated buttons and distinctive design. Avoid feature creep (no CMS, no backend, no auth) unless explicitly scoped. Single-page or few-page structure preferred.

## Design Standards

- **Typography**: Use distinctive font pairings; avoid Inter, Roboto, system-ui as primary display fonts.
- **Colors**: Define a cohesive palette via CSS variables; ensure WCAG AA contrast for text.
- **Layout**: Responsive by default; mobile-first; no horizontal scroll.
- **Buttons**: All interactive buttons MUST have visible hover/active states and smooth transitions.

## DevOps & Delivery Standards

- **Version Control**: Clean commit history; meaningful messages; branch strategy documented if applicable.
- **CI/CD**: Provide or reference pipeline config (e.g., GitHub Actions) for build/lint/deploy.
- **Deployment**: Document how to run locally and how to deploy (Docker, static host, or both).
- **Observability**: Basic build-time checks (lint, validate HTML/CSS); optional lighthouse CI.

## Governance

- This constitution supersedes ad-hoc decisions. All implementations MUST align with principles I–V.
- Amendments require: documented rationale, version bump per semver (MAJOR for principle removal/change; MINOR for new principle; PATCH for clarifications).
- Reviews MUST verify: unique design (no generic slop), animated buttons present, code quality, and DevOps showcase elements.

**Version**: 1.0.0 | **Ratified**: 2025-02-15 | **Last Amended**: 2025-02-15
