import { z } from "zod";

export const loginSchema = z.object({
	email: z.email("Невірний формат email"),
	password: z.string().min(1, "Вкажіть пароль"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
