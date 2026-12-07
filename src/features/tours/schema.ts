import { z } from "zod";
import type { TourInput } from "@/features/tours/types";

const twoDecimals = /^\d+(\.\d{1,2})?$/;

// The same rules as validatorCreateTour on the backend.
// The visit order of a hotel is its position in the list, so the form keeps only hotelId.
export const tourSchema = z.object({
	tourOperatorId: z
		.number({ error: "Оберіть туроператора" })
		.int()
		.positive("Оберіть туроператора"),
	name: z
		.string()
		.trim()
		.min(1, "Вкажіть назву туру")
		.max(100, "Назва довша за 100 символів"),
	description: z
		.string()
		.trim()
		.min(1, "Додайте опис туру")
		.max(5000, "Опис довший за 5000 символів"),
	durationDays: z
		.number({ error: "Вкажіть тривалість у днях" })
		.int("Тривалість має бути цілим числом")
		.min(1, "Тур триває щонайменше 1 день"),
	basePrice: z
		.number({ error: "Вкажіть базову ціну" })
		.positive("Ціна має бути більшою за 0")
		.refine((price) => twoDecimals.test(String(price)), {
			message: "Не більше двох знаків після коми",
		}),
	hotels: z
		.array(
			z.object({
				hotelId: z
					.number({ error: "Оберіть готель" })
					.int()
					.positive("Оберіть готель"),
			})
		)
		.superRefine((hotels, context) => {
			const seen = new Set<number>();
			hotels.forEach(({ hotelId }, index) => {
				if (seen.has(hotelId)) {
					context.addIssue({
						code: "custom",
						message: "Цей готель уже є в маршруті",
						path: [index, "hotelId"],
					});
				}
				seen.add(hotelId);
			});
		}),
});

export type TourFormValues = z.infer<typeof tourSchema>;

export const toTourInput = (values: TourFormValues): TourInput => ({
	...values,
	hotels: values.hotels.map(({ hotelId }, index) => ({
		hotelId,
		visitOrder: index + 1,
	})),
});
