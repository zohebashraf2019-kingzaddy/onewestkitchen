import { restaurant } from "./data";

/**
 * Ordering layer. Today every "order" action goes to DoorDash pickup.
 * When the restaurant approves direct ordering, swap `provider` to "direct"
 * and implement `createCheckoutSession` (e.g. Stripe Checkout in a route handler)
 * plus a kitchen notification (email/SMS/printer webhook).
 */
export type OrderProvider = "doordash" | "direct";
export const provider: OrderProvider = "doordash";

export const orderUrl = restaurant.links.order;

export type CartLine = { id: string; name: string; price: number | null; qty: number };

export const cartTotal = (lines: CartLine[]) =>
  lines.reduce((sum, l) => sum + (l.price ?? 0) * l.qty, 0);

/** Placeholder for a future, restaurant-approved direct checkout. Never called in demo mode. */
export async function createCheckoutSession(_lines: CartLine[]): Promise<never> {
  throw new Error("Direct ordering is not enabled. Orders are placed on DoorDash.");
}
