# Energy Shop Platform — Project Documentation Website

**منصة متجر الطاقة — موقع توثيق المشروع**

A bilingual (Arabic-first) enterprise documentation website that presents the full
pre-development study for the **Energy Shop** mobile app + admin panel + IoT platform.
Built for a client review before development begins.

- **Arabic-first** with a complete **English** secondary version.
- **RTL / LTR** switching, **light / dark** themes, responsive, print/PDF-ready.
- **17 core documents** covering business, product, technical, delivery, and design.
- Content is data-driven (JSON blocks) and rendered by a single design system.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
# production:
npm run build && npm run start
```

## The 17 documents

| # | Page | العربية | Route |
|---|------|---------|-------|
| 1 | Business Requirements (BRD) | وثيقة متطلبات الأعمال | `/docs/brd` |
| 2 | Scope of Work (SOW) | نطاق العمل | `/docs/sow` |
| 3 | Software Requirements (SRS) | متطلبات النظام | `/docs/srs` |
| 4 | Feature List | قائمة الخصائص | `/docs/features` |
| 5 | Roles & Permissions | الأدوار والصلاحيات | `/docs/roles` |
| 6 | User Journey | رحلة المستخدم | `/docs/journey` |
| 7 | UI/UX Wireframes | المخططات الهيكلية | `/docs/wireframes` |
| 8 | Clickable Prototype | النموذج التفاعلي | `/docs/prototype` |
| 9 | System Architecture | معمارية النظام | `/docs/architecture` |
| 10 | Database Design | تصميم قاعدة البيانات | `/docs/database` |
| 11 | API Structure | هيكل الواجهات البرمجية | `/docs/api` |
| 12 | Security Requirements | متطلبات الأمان | `/docs/security` |
| 13 | Project Roadmap | خارطة الطريق | `/docs/roadmap` |
| 14 | Testing & QA Plan | خطة الاختبار | `/docs/testing` |
| 15 | Support & Maintenance | الدعم والصيانة | `/docs/support` |
| 16 | Brand Identity | الهوية البصرية | `/docs/brand` |
| 17 | Simple UI/UX Guide | دليل الواجهة المبسّط | `/docs/ui-ux-guide` |

## Project structure

```
app/                    Next.js App Router (home dashboard, /docs/[slug], layout)
components/
  layout/               Shell, Sidebar, Topbar (search + language/theme/print)
  document/             BlockRenderer, DocumentView, StatusBadge
  common/               Icon set, Providers (locale + theme context)
lib/
  types.ts              Content model (DocPage + Block union)
  i18n.ts               Locale helpers + UI dictionary
  content.ts            Page loader, ordering, neighbors, categories
content/pages/          17 bilingual JSON documents + index.ts
docs-project/
  context/project-context.yaml    Structured Project Knowledge Base
  open-questions.md               Decisions needed from the client
  assumptions-log.md              Working assumptions to confirm
  traceability-matrix.md          BG → FEAT → FR/NFR → ENT/API → TC → Phase
```

## How content works

Each document is a JSON file conforming to the `DocPage` schema in `lib/types.ts`.
Every localizable string is `{ "ar": "...", "en": "..." }`, guaranteeing Arabic/English
parity. A single `BlockRenderer` renders block types (tables, cards, matrices, flows,
architecture layers, ERD, timeline, callouts, KPI grids, checklists) so styling stays
consistent and print-friendly. To edit content, change the JSON — no component edits needed.

## Traceability

Stable IDs run across all pages: `BG-*` business goals, `FEAT-*` features, `FR-*/NFR-*`
requirements, `BR-*` business rules, `ENT-*` entities, `API-*` endpoints, `SEC-*` security,
`TC-*` tests, `RM-*` roadmap. See `docs-project/traceability-matrix.md`.

## Status tags

Content is honest about certainty: **Confirmed**, **Assumption**, **TBD**, **High Risk**,
**Decision Needed**. Unconfirmed items are never presented as facts. See
`docs-project/open-questions.md` and `docs-project/assumptions-log.md`.

## Notes

- Fonts load from Google Fonts at runtime (Cairo, Inter, JetBrains Mono); the site falls
  back to system fonts if offline. The build never depends on font fetching.
- Diagrams are rendered as semantic HTML/SVG (no heavy diagram dependency), so they always
  render, work in RTL, and print cleanly.
