import { z } from "zod";

// The same rules as validatorCreateCountry on the backend.
export const countrySchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Вкажіть назву країни")
		.max(60, "Назва довша за 60 символів"),
});

export type CountryFormValues = z.infer<typeof countrySchema>;
