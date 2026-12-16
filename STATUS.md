STATUS — Amazon Ads for KDP Authors — Beginner Manual

What was built
--------------
A beginner manual for KDP authors running Amazon Ads, covering campaign setup, keyword selection, budget caps, and reading reports. Includes a printable campaign planner (static HTML) and an offline test suite.

Files
-----
- idea.md — idea record with VERDICT: BUILD
- README.md — overview with Usage section and copy-paste commands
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
npm test: 13 tests, 13 pass, 0 fail. Tests verify README Usage section, copy-paste
commands, LICENSE copyright line (Copyright (c) 2026 Asdale Dynamics, LLC), Asdale
Dynamics credit in README, 4 docs present (3+ required), docs total 3000+ words,
no stubs/TODOs/placeholders, static pages present, all local links resolve, idea.md
VERDICT: BUILD.

Known gaps
----------
- This is an educational guide and static HTML site, not an interactive app; no live
  Amazon Ads integration or API access (read-only, no ad account required).
- No financial or advertising advice; results vary by book, category, and bid.
- Bid and budget figures are examples, not guarantees.

Credit
------
Created for Asdale Dynamics, LLC — beginner-friendly AI education, books and guides,
and practical tools. Copyright (c) 2026 Asdale Dynamics, LLC.
