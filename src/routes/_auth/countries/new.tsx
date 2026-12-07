import { createFileRoute } from "@tanstack/react-router";
import { CountryCreatePage } from "@/features/countries/pages/CountryCreatePage";

export const Route = createFileRoute("/_auth/countries/new")({
	component: CountryCreatePage,
});
