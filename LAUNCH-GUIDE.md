# HallReady launch guide

> **Out of date since 24 December 2026.** The price and Stripe steps below have changed. Use `HANDOFF.md` instead.

Live site: https://hallready.vercel.app (Vercel project "hallready" in your team)
Source code: /mnt/project-files/hallready/ (Next.js). Built and tested 13 December 2026.

## What is built

- **Home page** with a 30-second "does Martyn's Law apply to us?" check, how it works, pricing (£49 per venue per year) and FAQs.
- **Pack builder** (/build): six short sections in plain English (venue, numbers, exits and safe places, lockdown, raising the alarm, hirers and review). Saves as you type, in the visitor's own browser. A sample hall loads with /build?sample=1.
- **The pack** (/pack): cover, capacity evidence, the four procedures (evacuation, invacuation, lockdown, communication), roles, hirer rules and a hire agreement clause, SIA notification record, one-page briefing, briefing log, annual review checklist. Prints cleanly or saves as PDF (13 pages).
- **Free vs paid**: free users see everything with a DRAFT watermark. Paying unlocks the clean pack, the hirer briefing link, the QR poster, a calendar reminder for the annual review and a checker for hirer confirmation codes.
- **Hirer briefing page** (/brief): a phone-friendly 2-minute briefing. The hirer ticks three boxes and gets a 6-character code to give the venue for its log. No accounts and no database: the venue's details travel inside the link.
- **Payments**: Stripe Checkout is wired in. It stays switched off until you add your keys (step 2 below).
- **Draft terms and privacy pages**, marked as drafts.

## What you need to do, in order

1. **Try it yourself (15 minutes).** Open the site on your phone and laptop, load the sample, print the pack, and send the sample to your friend. Note anything that reads wrong.
2. **Switch on payments (10 minutes).**
   - In Stripe, create a product "HallReady: one venue, 12 months" with a one-off price of £49. Copy the price ID (starts `price_`).
   - In Stripe, go to Developers, then API keys, and copy the secret key (or make a restricted key that can create and read Checkout Sessions).
   - In Vercel, open the hallready project, then Settings, then Environment Variables. Add `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID`. Optional: `STRIPE_MODE=subscription` if you make the price recurring yearly instead.
   - Redeploy (or ask me to). Test first with Stripe test-mode keys and card 4242 4242 4242 4242.
   - My suggestion: start with a one-off £49 payment. Halls and churches are used to paying once a year, and renewals can be a reminder email.
3. **Business basics.**
   - Pick and check the name: search Companies House and the UK trade mark register for "HallReady" before you spend on branding.
   - Put your trading name and a contact email into the Terms and Privacy pages (I can do this once you tell me them).
   - Register as self-employed with HMRC once you earn more than the £1,000 trading allowance, or set up a company with your friend.
   - Check whether you need to pay the ICO data protection fee (about £52 a year for a micro business). You will hold customer emails via Stripe.
   - Get the procedure wording checked once by someone with security or venue-safety experience. Consider professional indemnity insurance before you scale.
4. **Domain (optional, about £10 a year).** Buy something like hallready.co.uk and add it in Vercel under the project's Domains.
5. **GitHub (optional, 2 minutes).** Create an empty repo (for example rafay101/hallready) and tell me. Then every change I make deploys automatically, like EdgeCheck.

## How to reach your first 10 paying venues

The duty is expected to start in spring 2027, so January to April 2027 is the window when committees act.

- **ACRE's county network.** Most English counties have a rural community council with a village hall adviser. Offer each adviser a free licence and a group price for their member halls. One adviser can reach hundreds of halls.
- **Churches.** Diocesan church buildings and safeguarding officers, plus Methodist, URC and Baptist property teams. Church insurers (Ecclesiastical, Methodist Insurance, Congregational & General) publish Martyn's Law guidance and newsletters: pitch a guest article or partnership.
- **Parish and town councils.** Many own halls. Reach them through SLCC and the county associations of local councils (NALC network).
- **Hall booking software.** Hallmaster has thousands of halls and no Martyn's Law feature. A partnership or referral deal fits naturally because the hirer briefing goes with each booking.
- **Online groups.** Facebook groups for village hall committees, church administrators and parish clerks. Share the free scope check, not a sales pitch.
- **Direct email.** The Charity Commission register lists village hall charities. Keep emails one-to-one, relevant and with an easy opt-out.
- **Search.** Pages for "Martyn's Law village hall", "Martyn's Law church" and "hirer briefing template" will pull steady traffic as the start date nears. I can write these next.

**Offer ideas:** early-bird £29 before February 2027; group price (for example £399 for 20 halls) for county networks and dioceses.

## Main rivals (for your pitch)

Free GOV.UK planning tool; SME Solutions free generator; a £19 Payhip template kit; Standard Tier Ltd (£18 to £38 a month with training); Four Drills (£199 + VAT a year); Wellinhand (early access). None focus on briefing a changing stream of hirers, which is HallReady's angle.

## What to build once people pay

1. Accounts and cloud save, so several committee members can edit one pack.
2. Automatic hirer log: confirmations saved to the venue's log instead of codes read back.
3. Renewal and review reminder emails.
4. Group dashboard for county advisers and dioceses.

## Tech notes

- Stack: Next.js 16.5, React 19, `qrcode`, `lz-string`, `stripe`. No database.
- Environment variables: `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, optional `STRIPE_MODE=subscription`.
- Unlock is stored in the buyer's browser after Stripe confirms payment. If they change device, unlock again from their receipt (or email you). Accounts (above) fix this properly.
- Not legal advice: the site says so on every page and in the pack.
