import { z } from "zod";

export const createSubscriptionSchema = z.object({
  stripeProductId: z.string(),
  stripePriceId: z.string(),
  planId: z.string(),
});
