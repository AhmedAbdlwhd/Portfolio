# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and engineering managers hiring for AI/ML engineer roles (internship, graduate, junior). They skim the home page in under a minute, then read at most one case study and download the CV.

Secondary: founders, co-founders and early-stage teams who want evidence that Ahmed builds and ships real products.

## Product Purpose

Personal portfolio of Ahmed Abdelwahed, live at ahmed.ajxlabs.com. It exists to get Ahmed interviews for AI/ML engineering roles and to show the startups and products he is building. Success: a visitor understands what he does and how well within one screen, reads one case study, and emails him or downloads the CV.

## Positioning

A Computer Engineering (AI) student who builds end to end: the data, the ML model and the mobile or web app around it. He has shipped 5 AI/ML projects in an industry internship (ArpuPlus), won 1st place in a company-wide AI dubbing evaluation challenge, and is co-founding two startups (Sidequest, Coiffora) alongside an AI learning workspace (Baseirra) and a university AI inspection project (ILDQCS).

## Operating Context

Visitors arrive from LinkedIn, GitHub, the CV and job applications, often on a phone. They compare many candidates quickly. The CV (cv/cv.html → public/cv.pdf via `npm run cv`) and the GitHub profile README must say the same things as the site.

## Capabilities and Constraints

- Next.js (App Router) on Vercel; content lives in `src/lib/site.ts`, `content/projects/*.md`, `content/certifications.json`, `content/awards.json`; Credly badges load live with a fallback file.
- Existing features to keep: project case-study pages, project filter, light/dark theme, ⌘K menu (may be simplified), Download CV, certification list with "Show all" for introductory ones, Vercel Analytics.
- Private work (Sidequest, Coiffora, Baseirra, ILDQCS): show only name, one-line pitch, role, stack and an in-development status. No repo links, screenshots, internal details, launch markets or teammates' names.
- The Shofha AI dubbing work at ArpuPlus is partly confidential: it may be mentioned as in the Experience entry and award, but it must not become a case study.
- Startups stay out of Experience until they launch.
- Title is "AI & ML Engineer" (never "Aspiring").

## Evidence on Hand

- 4 public projects with real numbers and screenshots: University FAQ Chatbot (0.40 confidence cutoff, screenshot), Language Translation Tool (2-provider fallback, screenshot), Unemployment Analysis (24.9% peak, charts), Iris Classification (93.3% accuracy, confusion matrix). Images in `public/projects/`.
- Award: 1st place, AI Dubbing System Evaluation Challenge, ArpuPlus, Jun 2026 (no photo on hand).
- 14 certifications (Google, IBM, DeepLearning.AI, Udacity, Scrimba, Packt; 3 Credly badges), issuer logos in `public/logos/`.
- CV PDF in `cv/`.
- Not on hand, must not be fabricated: a portrait photo, recommendations or testimonials, written posts, live demos.

## Product Principles

1. Proof before claims: lead with what he shipped and what it measured, not adjectives.
2. Depth over breadth: a few well-told projects beat many shallow cards.
3. Honest seniority: borrow senior habits (decisions, trade-offs, outcomes) without inflating his level.
4. Private stays private: never leak unreleased product details.
5. One source of truth: site, CV and GitHub README stay in sync.

## Accessibility & Inclusion

WCAG 2.2 AA: readable contrast, keyboard navigation, reduced-motion support, works well on mobile.
