import { createFileRoute } from "@tanstack/react-router";
import { CountryEditPage } from "@/features/countries/pages/CountryEditPage";

export const Route = createFileRoute("/_auth/countries/$countryId")({
	component: CountryEditPage,
});
