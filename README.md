# BANĀTUL ATHAR SOCIETY — Campus Iftar Project 2027

A responsive React + Vite + Tailwind CSS website for the Campus Iftar Project 2027, with a simple Paystack Payment Page link and an optional Supabase-powered public fundraising progress display.

## Included

- Home, About Us, Campus Iftar Project, Donate and Contact pages
- Responsive mobile navigation and layouts
- Donation amount selector and anonymous-public-display preference UI
- One configurable Paystack Payment Page link used by all Donate Now buttons
- Supabase `campaign_stats` read integration for the fundraising progress card
- SQL schema with public read-only row-level security policy
- Contact links for phone, WhatsApp, email and TikTok
- Vercel-ready Vite configuration

## 1. Requirements

- Node.js 20.19+ or 22.12+ recommended
- npm
- A Paystack account and a configured donation Payment Page
- A Supabase project (optional; without it, the progress card displays GH₵0 / GH₵50,000)

## 2. Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## 3. Configure Paystack (Option A — one payment link)

1. Sign in to the organisation's Paystack Dashboard.
2. Create a Payment Page for the Campus Iftar Project 2027.
3. Configure it to accept the intended donation amount (including custom amounts if the Paystack page supports that setting for the account).
4. Copy the public Payment Page URL.
5. Put it in `.env`:

```env
VITE_PAYSTACK_DONATION_URL=https://paystack.com/pay/YOUR_REAL_PAGE_ID
```

6. Restart the Vite server after editing `.env`.

**Important limitation of Option A:** this is a static link. The selected amount and anonymous checkbox on this website are not transmitted to Paystack through the static URL. Donors may need to enter/select the amount again on Paystack. Configure the Paystack page itself to accept the donation amount. The anonymous checkbox is a display preference only and does not change Paystack's payer details or create an anonymous payment record. If you need amount prefill, automatic donation records or payment verification later, that requires a fuller integration (or a supported Paystack page workflow).

The Paystack URL is public by design. Never put a Paystack secret key in a `VITE_` variable or in frontend code.

## 4. Configure Supabase (optional but recommended)

1. Create a Supabase project.
2. Open the SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and anon/publishable key.
4. Add them to `.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
```

5. Restart the dev server.

The website reads the single public `campaign_stats` row. The included SQL intentionally creates only a public `SELECT` policy; it does not allow visitors to change fundraising totals.

### Updating the fundraising amount

Because Option A does not send verified payment events into Supabase, reconcile payments in the Paystack Dashboard/bank records and update the summary manually in Supabase SQL Editor:

```sql
update public.campaign_stats
set amount_raised = 1250, updated_at = now()
where id = 1;
```

Replace `1250` with the confirmed total in Ghana cedis. Do not count pending, failed or unverified payments.

## 5. Brand assets and content

- The current header uses a typographic placeholder mark (`ب`). Replace `src/components/Brand.jsx` with the approved Banātul Athar Society logo when the logo file is supplied.
- The homepage hero illustration is CSS artwork, so the site does not depend on stock photos.
- Contact details are in `src/lib/config.js` and `src/pages/Contact.jsx`.
- The WhatsApp number can be changed with `VITE_WHATSAPP_NUMBER`.
- The campaign target and default beneficiary count are 50,000 GHS and five schools, as supplied in the project brief.

## 6. Build for production

```bash
npm run build
npm run preview
```

The production output is in `dist/`.

## 7. Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add the same environment variables from `.env` under Vercel Project Settings → Environment Variables.
5. Deploy.

If you use React Router routes and direct URL refreshes return 404, add a `vercel.json` rewrite (already included) or configure the equivalent SPA fallback in your host.

## 8. Important operational notes

- Do not commit `.env`; it is ignored by Git.
- A Paystack payment link handles checkout on Paystack, but this website does not verify payment status.
- The progress tracker is a manually updated public summary, not a live transaction ledger.
- Confirm the organisation's final approved copy, logo, contact numbers and Paystack page settings before publishing.
