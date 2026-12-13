# HallReady handoff

Written 13 December 2026 so a co-founder can pick this up without any other context.

## What HallReady is

A web app that helps volunteer-run village halls, churches and community venues meet the **standard tier** of Martyn's Law (Terrorism (Protection of Premises) Act 2025). Duties are expected to start in spring 2027.

The venue answers plain questions. HallReady writes its four procedures (evacuation, invacuation, lockdown, communication) and puts them in a 13-page pack with capacity evidence, roles, a hire agreement clause, an SIA notification record, a briefing log and an annual review checklist. **What makes it different:** every venue gets a hirer briefing link and a QR poster. Hirers read a 2-minute briefing on their phone and get a confirmation code, which the venue writes in its log.

Business model: free to build and preview. £49 per venue per year unlocks the clean pack, the hirer link, the QR poster, the code checker and the review reminder. (Pricing is still open: see "Decisions still open".)

## Links and access

| What | Where |
|---|---|
| Live site | https://hallready.vercel.app |
| Code | https://github.com/rafay101/hallready (branch `main`) |
| Hosting | Vercel project `hallready` in Rafay's team. Ask Rafay to invite you to the team. |
| Payments | Stripe (Rafay's account). Not switched on yet. |
| Launch guide | `LAUNCH-GUIDE.md` in the repo |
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
| `src/app/build/Builder.tsx` | 6-step question builder |
| `src/app/pack/PackView.tsx` | The pack, unlock button, share link and QR, code checker |
| `src/app/brief/BriefView.tsx` | The hirer briefing page |
| `src/lib/pack.ts` | **All pack wording.** Edit here to change the procedures text |
| `src/lib/scope.ts` | The 30-second "does it apply?" check |
| `src/lib/venue.ts` | Data model, sample hall, storage helpers |
| `src/app/api/checkout`, `api/verify` | Stripe Checkout and payment check |
| `public/shots/` | Product screenshots used on the home page |

**Run it locally:** `npm install`, then `npm run dev`, then open http://localhost:3000. Before pushing, run `npm run build` and `npm run lint`.

**Switch on payments:** in Vercel, add `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID` (and optionally `STRIPE_MODE=subscription`), then redeploy. Test with Stripe test keys and card 4242 4242 4242 4242 first.

## Done so far

- Research on the law, the guidance and rivals (gov.uk free tool, SME Solutions, a £19 Payhip kit, Standard Tier Ltd, Four Drills, Wellinhand, Halo).
- MVP built and tested end to end: scope check, builder, pack, print to PDF, hirer link, QR poster, code checker, calendar reminder.
- Redesign (13 Dec): modern minimal look, illustrations, product screenshots, a comparison table, a fuller FAQ and the `/martyns-law` guide page.
- Copy avoids "guaranteed compliant" claims, in line with the SIA's March 2026 warning about paid compliance packages.

## To do next, in order

1. **Payments:** create the Stripe product and price, add the keys, and do a test purchase.
2. **Business basics:** trading name, contact email (Terms and Privacy pages are drafts), sole trader or Ltd registration, a written split between the founders, ICO fee check.
3. **Before the first sale:** a solicitor review of the pack wording and disclaimer, plus professional indemnity insurance (about £600 to £1,500 in total, per Tetsuro's plan).
4. **Email capture** on the scope-check result, with clear consent, into a newsletter tool (Buttondown, Beehiiv or Resend). This is the core asset in the expansion plan and is not built yet.
5. **Venue presets:** sample answers for a church, a sports club and a pub, not just a village hall.
6. **Extras for the pack:** staff briefing cards, a 10-minute briefing script, a floor-plan template, and Word (.docx) export so venues can edit.
7. **Search pages:** "Martyn's Law village hall", "...church", "...sports club", "invacuation plan template", "hirer briefing template".
8. **Partners:** ACRE county advisers, dioceses, sports governing bodies, Pubwatch. Offer a free member webinar and a co-branded checker.
9. **Deadline:** everything live by **31 January 2027**, since most sales will land in February and March.

## Decisions still open

- **Price:** £49 a year (current site) or Tetsuro's £29 one-off with a £19 early bird? Suggested compromise: £29 for the first year (£19 before 31 Jan), £15 a year for renewals, £79 for 3 to 10 venues, and partner licences.
- **Audience:** halls and churches first (where the hirer link matters most), then sports clubs and pubs.
- **Accounts and cloud save:** needed for multi-venue groups and for the newsletter and subscription plan. Supabase is the likely choice.

## Notes

- Everything is phrased as "helps you meet the duties", never "compliant" or "approved". Keep it that way.
- The site footer and pack both say it is not legal advice and not endorsed by the Home Office or the SIA.
