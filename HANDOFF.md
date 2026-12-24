# HallReady handoff

Written 13 December 2026 (updated 24 December 2026) so a co-founder can pick this up without any other context.

## What HallReady is

A web app that helps community venues (village halls, churches, mosques and temples, sports clubs, pubs, music venues, theatres, wedding venues, schools and more) meet the **standard tier** of Martyn's Law (Terrorism (Protection of Premises) Act 2025). Duties are expected to start in spring 2027.

The venue answers plain questions. HallReady writes its four procedures (evacuation, invacuation, lockdown, communication) and puts them in a 16-part pack with capacity evidence, roles, a hire agreement clause, an SIA notification record, a briefing log, an annual review checklist, cut-out volunteer briefing cards, a 10-minute briefing script and a floor-plan sheet. Unlocked venues can also download an editable Word copy. **What makes it different:** every venue gets a hirer briefing link and a QR poster. Hirers read a 2-minute briefing on their phone and get a confirmation code, which the venue writes in its log.

Business model: free to build and preview. £49 for the first year, then £29 a year, unlocks the clean pack, the hirer link, the QR poster, the code checker and the review reminder.

## Links and access

| What | Where |
|---|---|
| Live site | https://gethallready.co.uk |
| Code | https://github.com/rafay101/hallready (branch `main`) |
| Hosting | Vercel project `hallready` in Rafay's team. Ask Rafay to invite you to the team. |
| Payments | Stripe (Rafay's account). Not switched on yet. |
| Launch guide | `LAUNCH-GUIDE.md` in the repo |
| Partner pitch and emails | `docs/PARTNER-PITCH.md` and Claude Doc https://claude.ai/artifact/6JZ8sNcGPRk1EGuWrL8HZm |
| Email sign-ups | Private Vercel Blob store `hallready-signups`. Download a CSV at `/api/signups?key=ADMIN_KEY` (the key is in Vercel > hallready > Settings > Environment Variables) |
| Business plans | Tetsuro's two PDFs: "Martyn's Law preparedness kit business plan" and "Compliance hub expansion plan" |

**Deploying:** right now deploys are started by hand. To deploy on every push, Rafay should open Vercel, go to the hallready project's Settings, then Git, and connect `rafay101/hallready`.

## How the code works

- Next.js 16.5 (App Router), React 19, TypeScript. Plain CSS in `src/app/globals.css` (no Tailwind). Fonts: Geist (`geist` package).
- **No database and no accounts.** A venue's answers are saved in the browser's localStorage (`hallready.venue.v1`). The unlock flag is `hallready.unlocked.v1`.
- The hirer briefing is compressed into the link itself (`/brief#...`, using lz-string), so nothing is stored on a server.
- Confirmation code = a short hash of venue name, hirer name and date (`src/lib/brief.ts`). It is evidence of reading, not a security feature.

| File | Purpose |
|---|---|
| `src/app/page.tsx` | Home page |
| `src/app/martyns-law/page.tsx` | Plain-English guide to the law |
| `src/app/martyns-law/[slug]/page.tsx` + `src/lib/guides.ts` | Search pages for village halls, churches, sports clubs and pubs. Add a venue type by adding an entry to `guides.ts` |
| `/venues` (`src/app/venues/page.tsx`) | Index of all 14 venue guides, also shown as a grid on the home page |
| `src/app/privacy`, `src/app/terms`, `src/lib/site.ts` | Full privacy policy and terms. Business name, email and address come from env vars `NEXT_PUBLIC_TRADING_NAME`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_BUSINESS_ADDRESS` |
| `src/app/account`, `api/portal` | Manage or cancel plan online (Stripe customer portal) |
| `src/app/unsubscribe`, `api/unsubscribe` | Unsubscribe and delete sign-up record |
| `src/lib/samples.ts` | Sample answers: hall, church, club, pub (`/build?sample=church`) |
| `src/lib/docx.ts` | Word export of the pack |
| `src/components/SignUp.tsx`, `src/app/api/subscribe`, `api/signups` | Email sign-up, storage and CSV export |
| `src/app/opengraph-image.tsx` | Link preview image for social shares |
| `src/app/build/Builder.tsx` | 6-step question builder |
| `src/app/pack/PackView.tsx` | The pack, unlock button, share link and QR, code checker |
| `src/app/brief/BriefView.tsx` | The hirer briefing page |
| `src/lib/pack.ts` | **All pack wording.** Edit here to change the procedures text |
| `src/lib/scope.ts` | The 30-second "does it apply?" check |
| `src/lib/venue.ts` | Data model, sample hall, storage helpers |
| `src/app/api/checkout`, `api/verify` | Stripe Checkout and payment check |
| `public/shots/` | Product screenshots used on the home page |

**Run it locally:** `npm install`, then `npm run dev`, then open http://localhost:3000. Before pushing, run `npm run build` and `npm run lint`.

**Switch on payments:** in Vercel, add `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID`, then redeploy. Checkout is a yearly subscription by default, so the price must be the £29 recurring yearly price. The site adds a one-off £20 set-up fee to the first invoice (`STRIPE_SETUP_FEE_PENCE`), which makes the first year £49 (set `STRIPE_MODE=payment` for a one-off price instead, and change the renewal wording on the pack page and in the terms). In Stripe: turn on the customer portal (Settings > Billing > Customer portal, allow cancellation), copy its login link into `NEXT_PUBLIC_STRIPE_PORTAL_URL`, and turn on emails about upcoming renewals (the terms promise 7 days' notice). Test with Stripe test keys and card 4242 4242 4242 4242 first.

## Done so far

- Research on the law, the guidance and rivals (gov.uk free tool, SME Solutions, a £19 Payhip kit, Standard Tier Ltd, Four Drills, Wellinhand, Halo).
- MVP built and tested end to end: scope check, builder, pack, print to PDF, hirer link, QR poster, code checker, calendar reminder.
- Redesign (13 Dec): modern minimal look, illustrations, product screenshots, a comparison table, a fuller FAQ and the `/martyns-law` guide page.
- Growth round (13 Dec, afternoon): email sign-up with consent on the scope check, home page and guides; sample answers for a church, sports club and pub; briefing cards, briefing script, floor-plan sheet and Word export in the pack; four search pages plus sitemap and robots; link preview image; design polish (warm single-hue greys, tinted shadows, left-aligned headings, no sideways scrolling on phones, bigger small text, slashed zeros, hanging quotes, hero fills the screen); privacy notice updated for sign-ups; partner pitch and three email templates.
- Legal and trust pass (14 Dec), from Rafay's 17-point checklist: full UK GDPR privacy policy with subprocessors table, no-cookie/no-tracker statement and no-AI-training promise; terms with liability cap, auto-renewal, online cancellation, 14-day refunds, no uptime promise and no SOC 2 claims; terms tick box before checkout with acceptance stored in Stripe metadata; online cancellation page; download, load and delete your data in the builder; unsubscribe page. All npm packages are permissive (MIT/Apache/ISC/BSD; Geist font OFL; sharp's libvips is LGPL, dynamically linked, fine).
- Site extras (14 Dec): sign-ups now get a free one-page checklist PDF (`public/martyns-law-checklist.pdf`, printed from `/checklist`); a sample pack PDF (`public/sample-pack.pdf`); an About page (names and photos in `src/lib/about.ts`); cookie-free Vercel Web Analytics in code (switch it on in Vercel > Analytics).
- Home page widened from halls and churches to all community venues, plus 10 new venue guides (14 in total).
- Copy avoids "guaranteed compliant" claims, in line with the SIA's March 2026 warning about paid compliance packages.

## To do next, in order

Status checked 24 December 2026.

1. **Business email (by 29 December):** the domain gethallready.co.uk was bought and connected on 24 December. Next, set up hello@gethallready.co.uk with SPF, DKIM and DMARC. The inbox needs about a week of normal use before any outreach.
2. **Business basics:** the trading name and contact email are live on the legal pages. Still needed: a mail forwarding address (set `NEXT_PUBLIC_BUSINESS_ADDRESS`, then redeploy; don't use a home address), partnership or Ltd registration, a written split between the founders, and the ICO fee.
3. **Payments (before the first outreach email):** create a £29 yearly recurring price in Stripe, add the keys, set up the customer portal and do a test purchase. The outreach email gives the price, so venues need to be able to pay.
4. **Before the first sale:** a solicitor review of the pack wording and disclaimer, plus professional indemnity insurance (about £600 to £1,500 in total, per Tetsuro's plan).
5. **London outreach (planned from 5 January 2027):** 223 venues, up to 25 emails a day, Tuesdays to Thursdays. Check first that each one really runs a venue. The other 27 on the list are unincorporated charities and must not be cold emailed.
6. **Compare with the SIA's planning tool:** the SIA published a free standard tier planning tool on 9 November 2026. Check that the pack covers everything it asks for.
7. **Newsletter:** sign-ups are already being saved. Make a free Buttondown account, add its API key as `BUTTONDOWN_API_KEY` in Vercel, and new sign-ups are copied there automatically.
8. **Search:** add the site to Google Search Console (code goes in `NEXT_PUBLIC_GSC_VERIFICATION`) and submit `/sitemap.xml`.
9. **Partners:** find named contacts, then send the partner emails to ACRE county advisers, dioceses and county sports partnerships.
10. **Deadline:** everything live by **31 January 2027**, since most sales should land in February and March.

## Decided

- **Price:** £49 for the first year, then £29 a year (decided 21 December 2026).
- **No free pilot** (scrapped 22 December 2026). Building and previewing a pack stays free.
- **Audience:** all community venues, not only halls and churches.

## Decisions still open

- **Group and partner pricing** for venues with several sites, dioceses and county networks.
- **Accounts and cloud save:** needed for multi-venue groups. Supabase is the likely choice.

## Notes

- Everything is phrased as "helps you meet the duties", never "compliant" or "approved". Keep it that way.
- The site footer and pack both say it is not legal advice and not endorsed by the Home Office or the SIA.
