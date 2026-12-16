STATUS — Amazon Ads for KDP Authors — Beginner Manual

What was built
--------------
A beginner manual for KDP authors running Amazon Ads, covering campaign setup, keyword selection, budget caps, and reading reports. Includes a printable campaign planner (static HTML) and an offline test suite. Written plainly, step by step, never condescendingly — like a friend would explain it.

Files
-----
- idea.md — idea record with VERDICT: BUILD
- README.md — overview with Usage section, copy-paste commands, quality sections, credit, license
- LICENSE — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- docs/campaign-setup.md — creating a first Sponsored Products campaign
- docs/keyword-selection.md — keywords, match types, negative keywords
- docs/budget-caps.md — daily budgets, portfolio caps, break-even math
- docs/reading-reports.md — impressions, clicks, CTR, CPC, ACOS, search term report
- static/index.html — HTML landing site linking to all guides
- static/campaign-planner.html — printable one-page campaign planner
- tests/guide.test.js — automated offline tests (node --test)
- package.json — npm test script
- STATUS.md — this file

How to run it
-------------
Read the guides in order:
  open docs/campaign-setup.md
  open docs/keyword-selection.md
  open docs/budget-caps.md
  open docs/reading-reports.md

Open the printable planner:
  open static/campaign-planner.html
  (then Ctrl+P / Cmd+P to print)

Or open static/index.html in a browser for the full site.

On Linux replace `open` with `xdg-open`; on Windows use `start`.

Run the automated tests:
  npm install
  npm test

Verification results
--------------------
npm test: 14 tests, 14 pass, 0 fail. Tests verify README Usage section, copy-paste
commands, README required quality sections (What this is, What's inside, Usage, Who
this is for, Credit, License), LICENSE copyright line (Copyright (c) 2026 Asdale
Dynamics, LLC), Asdale Dynamics credit in README, 4 docs present (3+ required), docs
total 3000+ words, no stubs/TODOs/placeholders, static pages present, all local links
resolve, idea.md VERDICT: BUILD.

Known gaps
----------
- This is an educational guide and static HTML site, not an interactive app; no live
  Amazon Ads integration or API access (read-only, no ad account required).
- No financial or advertising advice; results vary by book, category, and bid.
- Bid and budget figures are examples, not guarantees.
- The site links to Markdown guide files; browsers display Markdown as plain text
  unless a Markdown viewer extension is installed. The guides are intended to be read
  as files or printed via the planner.

Credit
------
Created for Asdale Dynamics, LLC — beginner-friendly AI education, books and guides,
and practical tools that the LLC can publish or sell. Copyright (c) 2026 Asdale
Dynamics, LLC.
