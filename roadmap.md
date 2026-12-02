# Roadmap

- [x] Contact/payment replaced everywhere: WhatsApp 01060692738, Vodafone Cash 01095777342 instead of InstaPay, Facebook link instead of Instagram.
- [ ] Orders, payment receipts, RSVPs and album uploads from the designer and demos still go to the original owner's database (`CFG.sbUrl` in `public/studio.html`, `public/memories/config.js`), and finished invitation links are built on farhetnainvite.com; needs the user's own backend (user approved; needs an orders system with an admin page — waiting on the user's admin email).
- [x] Site renamed to رُوزا (Roza in English text); prices on the four rebuilt pages are in Egyptian pounds.
- [x] Language switch (EN) works on home, birthday, sebou, memories, the designer and the 22 bilingual design demos.
- [ ] No English version exists for 7 design demos (blue-hydrangea, enchanted-palace, ivory-lace-royal, olive-grove, pearl-silk, unwritten-story, yaqout), the magazine page, the album order page (`public/memories/designs.html`) and the album guest demo; the source site has none either. Translate only if the user asks.
- [ ] Old address farhetnainvite.com still shows in the designer's link field, the album QR card and some share-image tags; replace once the user's own address is known.
- [ ] Confirm the mirrored pages (`/studio.html`, `/<design>/index.html`) are served after publishing (only checked in preview).
- [ ] The couple's own gift field in the designer still says InstaPay (it is the couple's account, not the shop's); change only if the user asks.
- [ ] User wants the site's data on her own Supabase account instead of Lovable Cloud; the orders system waits until she connects it in Settings → General → External Supabase (Cloud holds no tables, users or files).
