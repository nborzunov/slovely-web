import { describe, expect, it } from "vitest";

import { parsePaywallBody } from "./paywall";

describe("parsePaywallBody", () => {
  it("reads paywall message and checkout url from API errors", () => {
    expect(
      parsePaywallBody({
        detail: "You've used all 10 free practice messages.",
        paywall: {
          message: "You've used all 10 free practice messages.",
          checkout_url: "https://checkout.stripe.com/test",
        },
      }),
    ).toEqual({
      message: "You've used all 10 free practice messages.",
      checkoutUrl: "https://checkout.stripe.com/test",
    });
  });

  it("returns null when the payload is not a paywall response", () => {
    expect(parsePaywallBody({ detail: "Unauthorized" })).toBeNull();
  });
});
