import Stripe from "stripe";

// Returns null when Stripe isn't configured yet, so the site still works as a free preview.
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}
