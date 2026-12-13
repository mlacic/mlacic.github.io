# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS and vanilla JS. One page. Hosted on GitHub Pages (`main`, root). No framework, no build step. Decided by the user.

## Users

Recruiters and hiring managers in Croatia screening candidates for Key Account Manager roles and the next step up (Senior or Strategic Account Manager, Head of Key Accounts, Sales Team Lead, Sales Manager). They arrive from a CV, a LinkedIn profile or an email, on a laptop or a phone, and skim for a few seconds before deciding whether to make contact.

## Product Purpose

A personal page for Mario Lacić that gets a relevant recruiter or hiring manager to email him. Success is a first email from a qualified contact. LinkedIn and a CV download are secondary actions.

## Positioning

He manages client accounts in equipment leasing: he talks cost, risk and payment with directors and business owners, and stays on the account from the first offer through delivery and collection.

## Operating Context

Mario is a Key Account Manager at I4Next Leasing Croatia (since May 2021; his LinkedIn profile is the source of truth for positions), selling equipment financing: IT (core business), medical, parking and communal equipment, CNC machines, solar power plants. Earlier roles: Frigo Marine (nautical equipment, brand manager for Crewsaver and Mente Marine), Roto Dinamic (beverages, HoReCa and retail), Osilovac (wine, HoReCa and retail). BA in Accounting and Finance, University of Split. Based in Zagreb, Croatia. Source of facts: `documents/mario_lacic_cv.pdf`.

## Capabilities and Constraints

- English only. Copy follows `TROPES.md`.
- Primary action is email. The address is shown as text with a copy button, because `mailto:` fails for many desktop users.
- Not shown anywhere: date of birth, gender, phone number, home address.
- No availability statement and no testimonials section.
- The CV link points to `documents/mario_lacic_cv.pdf`: one A4 page built from `assets/src/cv.html`, with only the obfuscated email and LinkedIn as contact details.
- The portrait is Mario's own photo, cropped square, shown as a circle, and served as WebP with a JPEG fallback. The uncropped original is kept outside the repository.
- No cookies, trackers or third-party font CDN.
- Findable by search on purpose (good SEO). `robots.txt` only disallows `/documents/`, because PDFs are a common target for address harvesters. No email address appears in the HTML or structured data.
- The email address is never in the HTML: it is shown as `name [at] domain [dot] com` and the real address is built by script on click.

## Brand Commitments

First-person, concrete voice. Restrained editorial layout with a personal tone. No generic sales vocabulary.

## Evidence on Hand

- EUR 800k financed volume, full year 2025, at I4Next Leasing Croatia. Shown once and understated, as the closing line of the deal sequence on the page and as the last I4Next bullet in the CV. Never in the hero, titles or link previews.
- Mentored 3 colleagues.
- Clients are directors and business owners.
- Languages: Croatian native, German C1 listening and reading (B2 speaking and writing), English B2.
- No figures for earlier roles. No third-party quotes. Do not invent either.

## Product Principles

1. The first screen answers who, what role and how to make contact, at 360 px and at 1280 px.
2. Every claim is one Mario can defend in an interview.
3. Specifics over adjectives: name the work, the equipment, the brands.
4. One primary action, repeated, never competing with another.
5. Nothing on the page needs explaining to a recruiter who has 7 seconds.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard use, visible focus, reduced-motion respected, readable at 320 px.
