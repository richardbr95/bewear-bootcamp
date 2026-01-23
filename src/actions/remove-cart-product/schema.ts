import { z } from "zod";

export const removeProductFromCartShema = z.object({
  CartItemId: z.string().uuid(),
});
