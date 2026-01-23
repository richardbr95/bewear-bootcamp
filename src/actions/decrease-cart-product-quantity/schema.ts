import { z } from "zod";

export const DecreaseCartProductQuantitySchema = z.object({
  CartItemId: z.uuid(),
});
export type DecreaseCartProductQuantitySchema = z.infer<
  typeof DecreaseCartProductQuantitySchema
>;
