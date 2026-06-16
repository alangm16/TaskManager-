import { z } from "zod";

export const taskSchema = z.object({
    title: z
    .string()
    .min(3, "El título debe tener al menos 3 carácteres")
    .max(150, "Máximo 150 carácteres"),
    description: z
    .string()
    .max(500, "Máximo 500 carácteres")
    .optional(),
});

export type TaskFormData = z.infer<typeof taskSchema>;