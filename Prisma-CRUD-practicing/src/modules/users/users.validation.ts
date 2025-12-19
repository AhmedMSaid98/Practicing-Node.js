import z from "zod";

export const createUserSchema = z.object({
    firstName: z.string({ error: "First name is required" }).min(3, "Minimum characters should be 3").max(20, "Maximum characters should be 20"),
    lastName: z.string({ error: "Last name is required" }).min(3, "Minimum characters should be 3").max(20, "Maximum characters should be 20"),
    email: z.email().min(15, "Minimum characters should be 15").max(100, "Maximum characters should be 100"),
    password: z
        .string({ error: "Password is required" })
        .min(7, "Minimum characters should be 7")
        .max(100, "Maximum characters should be 100")
        .regex(/[A-Z]/, { error: "Must contain at least one uppercase letter" })
        .regex(/\d/, { error: "Must contain at least one number" })
        .regex(/[^A-Za-z0-9]/, { error: "Must contain at least one special character" }),
});

export const getUserByIdSchema = z.object({
    id: z.string({ error: "Id is required" }),
});

export const getAllUsersSchema = z.object({
    limit: z.number().gt(0, "Limit must be greater than 0").lt(20, "Maximum limit is 20").optional(),
    page: z.number().gt(0, "Page must be greater than 0").optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().optional(),
});

export const updateUserSchema = z.object({
    id: z.string({ error: "Id is required" }),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().optional(),
    password: z.string().optional(),
});

export const deleteUserSchema = z.object({
    id: z.string({ error: "Id is required" }),
});

export type IUserCreate = z.infer<typeof createUserSchema>;
export type IUserGetUserById = z.infer<typeof getUserByIdSchema>;
export type IUserGetAllUsers = z.infer<typeof getAllUsersSchema>;
export type IUserUpdate = z.infer<typeof updateUserSchema>;
export type IUserDelete = z.infer<typeof deleteUserSchema>;
