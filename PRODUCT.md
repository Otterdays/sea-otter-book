# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: plain static HTML, CSS, and vanilla JavaScript with local assets, so the book opens offline from the folder with no build step or server.

## Users

A curious general reader who supplied a popular sea-otter fact sheet and wants to read it as an organized, book-like experience without wading through social-media formatting. Secondary readers are students, teachers, and otter enthusiasts who want to know which popular claims are solid and which need correcting.

## Product Purpose

Fact-check the supplied sea-otter fact sheet against authoritative sources, then present the reviewed material as a short illustrated natural-history book that can be read page by page or spread by spread. Success means a reader can enjoy the book cover to cover, trust each claim, and see exactly what was verified, corrected, or qualified.

## Positioning

Unlike a plain fact sheet or a generic trivia page, this is a reviewed field monograph: every chapter carries its provenance, corrections live beside the prose they qualify, and a full fact-check ledger links each original claim to its verdict and source.

## Operating Context

Lives in `/home/ryan/Desktop/sea-otter-book/` and is opened directly from `index.html` in a browser. Should work offline, on a laptop screen and on a phone, and print as a clean reading copy.

## Capabilities and Constraints

- Content derived from a 16-section sea-otter fact sheet about species, fur, armpit pockets, tool use, appetite, motherhood, rafts, keystone-species effects, seagrass, senses, predators, reproduction, the fur-trade near-extinction, conservation, quick facts, and a takeaway.
- Claims must be verified against authoritative sources (USGS, USFWS, NOAA, COSEWIC, IUCN, PNAS, Science, peer-reviewed literature) and corrected where inaccurate.
- No invented testimonials, no fabricated statistics, no autoplay audio. No generated imagery requested by the user; use public-domain / CC-licensed photographs with attribution.
- Undecided: deployment target and custom domain; none requested.

## Brand Commitments

No existing brand. Voice: precise, vivid, occasionally wry natural-history writing; corrections are stated plainly, never sneeringly.

## Evidence on Hand

- Supplied fact sheet: 16 numbered sections, title "THE SEA OTTER — Nature's Furry, Rock-Wielding, Kelp-Forest-Defending Little Psychopath".
- Research notes and source URLs gathered during fact-checking (USGS, USFWS, NOAA, COSEWIC, IUCN Red List, PNAS 2013 & 2025, Science 2024, Alaska DFG, UC Davis Wildlife Health Center, NPS, Riedman & Estes 1990).
- 15 locally downloaded Wikimedia Commons photographs with license metadata (public domain and CC BY 2.0 / CC BY-SA where noted), stored in `assets/img/` and credited per plate in Appendix C of the book.
- Live deliverable: `index.html` plus `css/book.css`, `js/book.js`, `assets/fonts/`, `assets/img/`.
- Design system and visual direction recorded in `DESIGN.md`.

## Product Principles

- The corrected fact is the story; show the correction instead of hiding it.
- Organize for continuous reading, not scrolling trivia: every spread should earn its turn.
- Keep the wonder and keep the receipts: lively prose, visible evidence.
- Respect the reader's device, eyes, keyboard, and printer.

## Accessibility & Inclusion

- Keyboard page turning, visible focus states, WCAG AA contrast, semantic headings, reduced-motion support, and a full scroll view that works without JavaScript.
