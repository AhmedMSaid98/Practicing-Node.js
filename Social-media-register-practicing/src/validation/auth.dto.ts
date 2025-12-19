import { z } from "zod";

export const LinkAccountSchema = z.object({
    token: z.string().min(10),
    // other fields you expect from client after OAuth
});
