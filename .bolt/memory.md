# Project memory

## Product intent & audience

- Digital wedding invitation platform "LAMSA DESIGNS" (رُوزا), bilingual Arabic/English, for couples ordering personalized invitations plus a related Memories photo-album product.
- Core offering: design templates → custom editing → manual Vodafone Cash payment (01095777342) with receipt upload → owner approval via activation code → live unique invitation link.

## Brand personality & voice

- Elegant, celebratory, design-forward (20+ themed demo designs: yaqout, palace-gate, sage-arch, etc.).
- Bilingual copy throughout; owner contact via WhatsApp links.

## Visual design & UX direction

- Must preserve existing design, layouts, colors, animations, and all completed features — no redesign, no component replacement, no file deletion.
- Designer page (`public/studio.html`, ~4,000 lines) is the centerpiece; React app handles main site (home, Memories, Birthday, Sebou).
- Memories system: order page, QR card generator (3 styles), guest upload page, couple's album dashboard.
- RSVP dashboard with guest list, attendance chart, search; guest photo and voice-message viewers; QR table card printing.

## Decisions, constraints & rationale

- Framework: vite-react; static designer at `public/studio.html`.
- Supabase project: `omstbitkttkcwnaaotgc.supabase.co` — is the site's own DB (old owner's-DB concern is stale). 9 tables, RLS on; all 34 called SQL functions exist (invites, invite_orders, invite_codes, RSVPs, albums, etc.).
- Receipts stored as base64 text in `invite_orders.receipt`; songs as uploads to `songs` storage bucket; edit codes let customers re-edit saved invitations; unique slugs via `/slug` → `/studio.html#s=slug` redirect with pending/disabled states.
- Workflow is manual Vodafone Cash payment — must be preserved; gift field says InstaPay intentionally.
- Owner dashboards (orders/receipts, albums) are role-protected (admin role; owner email: rehabyasser009@gmail.com).

## Open questions & assumptions

- **Blocker:** Supabase has zero storage buckets — `songs`, `photos`, `memories` don't exist, so all uploads (songs, guest photos, voice wishes, album media) fail. Fix approved-pending: create 3 private buckets + policies.
- DB is empty/never exercised end-to-end; needs one full order test after buckets exist.
- No admin-role account yet; onboarding needed for rehabyasser009@gmail.com so orders/receipts dashboard is reachable.
- Old domain `farhetnainvite.com` referenced in 5 places (designer link field, QR card, magazine page, yaqout & enchanted-palace demos, birthday script) — needs replacing.
- 7 demos lack English versions (blue-hydrangea, enchanted-palace, ivory-lace-royal, olive-grove, pearl-silk, unwritten-story, yaqout) plus magazine page, designs page, album guest demo — English toggle no-op there.
- Security: guest-callable functions (RSVP submit, photo/voice upload, order creation) are public by design but lack rate limiting; receipts contain payment screenshots stored as text — low-priority hardening later.
- Awaiting user approval before making any changes; proposed order: buckets → end-to-end test → domain fixes → admin onboarding → (optional) demo translations.