import z from "zod";

export const registerSchema = z.object({
    firstName: z.string({ error: "first name is required" }).min(3, "Minimum character is 3").max(23, "Maximum character is 23"),
    lastName: z.string({ error: "last name is required" }).min(3, "Minimum character is 3").max(23, "Maximum character is 23"),
    email: z.email({ error: "Email is required" }),
    password: z
        .string({ error: "password is required" })
        .min(8, "Minimum character is 8")
        .max(30, "Maximum character is 30")
        .regex(/[A-Z]/, { error: "Must contain at least one uppercase letter" })
        .regex(/\d/, { error: "Must contain at least one number" })
        .regex(/[^A-Za-z0-9]/, { error: "Must contain at least one special character" }),
});

export const loginSchema = z.object({
    email: z.email({ error: "Email is required" }),
    password: z.string({ error: "password is required" }),
});

export const forgetPasswordSchema = z
    .object({
        email: z.email({ error: "Email is required" }),
        firstName: z.string({ error: "first name is required" }).min(3, "Minimum character is 3").max(23, "Maximum character is 23"),
        password: z
            .string({ error: "password is required" })
            .min(8, "Minimum character is 8")
            .max(30, "Maximum character is 30")
            .regex(/[A-Z]/, { error: "Must contain at least one uppercase letter" })
            .regex(/\d/, { error: "Must contain at least one number" })
            .regex(/[^A-Za-z0-9]/, { error: "Must contain at least one special character" }),
        confirmPassword: z.string({ error: "Confirm password is required" }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        error: "Confirm password doesn`t match the password",
    });

export type IRegisterUser = z.infer<typeof registerSchema>;
export type ILoginUser = z.infer<typeof loginSchema>;
export type IForgetPasswordUser = z.infer<typeof forgetPasswordSchema>;
