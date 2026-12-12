# APO Gamma Alumni Association — Membership Portal (design prototype)

Frontend-only prototype for design approval. Uses sample data held in memory. It has no live authentication, payments, or backend.

## Run
```
npm install
npm run dev            # http://localhost:5173
npm run build:single   # one self-contained HTML file in dist-single/
```

## Screens (use the floating "Screens" button to jump between them)
| # | Screen | Route |
|---|---|---|
| 1 | Login (with demo sign-in chips) | `#/login` |
| 2 | Three-step Member Registration | `#/register` |
| 3 | Forgot Password (request, sent, reset, done) | `#/forgot-password` |
| 4 | Pending Approval | `#/pending` |
| 5 | Member Dashboard (General Member) | `#/member` |
| 6 | Member Profile | `#/profile` |
| 7 | MIGS Member Dashboard | `#/migs` |
| 8 | Digital Membership ID (flip card + QR) | `#/digital-id` |
| 9 | Admin Dashboard | `#/admin` |
| 10 | Membership Approval (bulk actions, review sheet) | `#/admin/approvals` |
| 11 | Dues Management (record/verify payments) | `#/admin/dues` |
| + | Member Dues & Payments | `#/dues` |

## Structure
- `src/components/ui/`: shadcn/ui-style primitives (Radix + Tailwind + CVA)
- `src/components/brand/`: logo, wordmark, header curve, ribbons, pillar motif
- `src/components/layout/`: Auth, Member, and Admin shells, plus the review navigator
- `src/components/shared/`: form fields, stepper, stat cards, badges, tables, chart
- `src/store/portal.tsx`: in-memory store (swap for Supabase queries later)
- `src/data/sample.ts`: sample members, dues, events, announcements
- Design tokens: `tailwind.config.js` (brand, cream, gold, navy, ink) and `src/index.css`

## Fee rules (as configured in `src/data/sample.ts`)
- Membership fee: **₱2,000**, one-time, due after the application is approved.
- Monthly dues: **₱100 / month**.
- Annual dues paid in one payment: **₱1,000** for a full calendar year (Jan–Dec), which saves ₱200 compared with paying monthly.
  This option opens when a member is paid up to December. Members behind mid-year first catch up with monthly dues.
- A member is **MIGS** when the membership fee is paid and dues are paid through the current month.
- Each member record stores `membershipFeePaid` and `duesPaidThrough` ("YYYY-MM"). Each payment stores `type`, `months`, `coverage`, `through` and `amount`.
