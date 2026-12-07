import { z } from "zod";

const SMALLINT_MAX = 32_767;

const text = (label: string, maxLength: number): z.ZodString =>
	z
		.string()
		.trim()
		.min(1, `Вкажіть ${label}`)
		.max(maxLength, `Не довше за ${maxLength} символів`);

// The same rules as validatorCreateHotel on the backend.
// An empty number input gives NaN, and z.number() reports it with the `error` message.
export const hotelSchema = z.object({
	cityId: z.number({ error: "Оберіть місто" }).int().positive("Оберіть місто"),
	name: text("назву", 100),
	description: text("опис", 5000),
	phone: z
		.string()
		.regex(/^\d{1,15}$/, "Телефон: від 1 до 15 цифр без пробілів і +"),
	email: z.email("Невірний формат email").max(254, "Не довше за 254 символи"),
	address: z.object({
		city: text("місто", 100),
		street: text("вулицю", 100),
		house: z
			.number({ error: "Вкажіть номер будинку" })
			.int("Номер будинку має бути цілим числом")
			.min(1, "Номер будинку від 1")
			.max(SMALLINT_MAX, `Номер будинку до ${SMALLINT_MAX}`),
	}),
});

export type HotelFormValues = z.infer<typeof hotelSchema>;
