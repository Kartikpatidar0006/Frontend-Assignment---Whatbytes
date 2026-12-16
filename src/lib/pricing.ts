export const FREE_SHIPPING_THRESHOLD = 500;
export const SHIPPING_FEE = 15;
export const TAX_RATE = 0.08;

export interface PriceTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function calculateTotals(subtotal: number): PriceTotals {
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
  };
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
