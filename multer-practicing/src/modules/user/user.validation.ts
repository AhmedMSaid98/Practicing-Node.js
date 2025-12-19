import z from "zod";

export const userCreateSchema = z.object({
    fullName: z.string(),
    email: z.email(),
    password: z.string(),
    image: z.file(),
});

export type IUserCreate = z.infer<typeof userCreateSchema>;
