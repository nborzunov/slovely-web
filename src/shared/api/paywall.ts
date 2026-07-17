export type PaywallPayload = {
  message: string;
  checkoutUrl: string | null;
};

export function parsePaywallBody(body: unknown): PaywallPayload | null {
  if (typeof body !== "object" || body === null) return null;
  const paywall = (body as { paywall?: { message?: string; checkout_url?: string | null } })
    .paywall;
  if (!paywall?.message) return null;
  return { message: paywall.message, checkoutUrl: paywall.checkout_url ?? null };
}
