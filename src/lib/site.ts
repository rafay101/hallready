// Business details shown in the legal pages. Set these in Vercel environment variables:
// NEXT_PUBLIC_TRADING_NAME (e.g. "HallReady Ltd" or "Jane Smith trading as HallReady")
// NEXT_PUBLIC_CONTACT_EMAIL (e.g. hello@yourdomain.co.uk)
// NEXT_PUBLIC_BUSINESS_ADDRESS (optional postal address)
export const site = {
  name: "HallReady",
  // Set NEXT_PUBLIC_SITE_URL (e.g. https://gethallready.co.uk) once the domain is live.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hallready.vercel.app").replace(/\/$/, ""),
  tradingName: process.env.NEXT_PUBLIC_TRADING_NAME || "HallReady",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  updated: "21 December 2026",
  // Pricing: first year includes a one-off set-up fee, then the yearly renewal.
  priceFirstYear: 49,
  priceRenewal: 29,
};
