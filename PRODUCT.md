# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are students choosing a course project. They arrive needing a scoped, doable project idea with an explicit plan they can evaluate, show, or build.

## Product Purpose

IdeyaMo generates project ideas from three inputs — field, difficulty level, and preferred technology. Each request yields project titles, objectives, features, possible technology stacks, and a phased project plan. Success means users save and return to generated ideas.

## Positioning

The product turns a three-control brief into a complete, buildable project brief in one step, rather than a list of vague titles. It combines idea generation with an immediately usable phased plan and a persistent history of past ideas.

## Operating Context

Web and installed PWA use on a device; users may be offline and still consult their last result. Generated ideas are saved in browser storage on that device and revisited from the same interface.

## Capabilities and Constraints

- Inputs: field, difficulty level, preferred technology.
- Outputs: 3 project ideas per request, each with title, summary, objectives, features, tech stack, and phased plan.
- Saved history: device-local in the browser, most recent 20 entries (no auth).
- Technical: Next.js App Router for frontend and backend; browser `localStorage` for saved history; Gemini API for generation; Vercel for HTTPS hosting.
- PWA requirements: installable web app manifest, service worker with cached shell and offline support, responsive on mobile and desktop.
- No auth, billing, or multi-user collaboration is part of the product.

## Brand Commitments

Name: IdeyaMo. No other visual or voice constraint has been made binding by the user.

## Evidence on Hand

Existing implementation in `app/page.tsx`, `app/api/generate/`, `public/sw.js`, and `lib/types.ts`. No real user research, testimonials, analytics, or usage data exists; none may be invented.

## Product Principles

- Reduce the gap between an idea and a buildable course project: always deliver objectives, features, a stack, and a plan.
- Respect the brief: field, difficulty, and preferred technology govern every generated idea.
- Make return visits effortless: saved history and the last result stay available.
- Keep the installed experience dependable: offline users can still read what they already have.
