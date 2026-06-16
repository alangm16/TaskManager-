import { email, z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "Mínimo 6 carácteres"),
});

export const registerSchema = loginSchema.extend({
    name: z.string().min(2, "El nombre es muy corto"),
    confirmPassword: z.string(),
}).refine(
    (data) => data.password === data.confirmPassword,
    { message: "Las contraseñas no coinciden", path: ["confirmPassword"]}
);

export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;