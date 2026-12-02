# Roadmap

- [x] Contact/payment replaced everywhere: WhatsApp 01060692738, Vodafone Cash 01095777342 instead of InstaPay, Facebook link instead of Instagram.
- [ ] Orders, payment receipts, RSVPs and album uploads from the designer and demos still go to the original owner's database (`CFG.sbUrl` in `public/studio.html`, `public/memories/config.js`), and finished invitation links are built on farhetnainvite.com; needs the user's own backend (user approved; needs an orders system with an admin page — waiting on the user's admin email).
- [x] Site renamed to رُوزا (Roza in English text); prices on the four rebuilt pages are in Egyptian pounds.
- [ ] Language switch (EN): works on home, birthday, sebou and memories via `public/i18n.js`; still to verify on the design demos and the designer.
- [ ] Old address farhetnainvite.com still shows in the designer's link field, the album QR card and some share-image tags; replace once the user's own address is known.
- [ ] Confirm the mirrored pages (`/studio.html`, `/<design>/index.html`) are served after publishing (only checked in preview).
- [ ] The couple's own gift field in the designer still says InstaPay (it is the couple's account, not the shop's); change only if the user asks.
- [ ] User wants the site's data on her own Supabase account instead of Lovable Cloud; decide how before building the orders system (nothing is stored in Cloud yet).
