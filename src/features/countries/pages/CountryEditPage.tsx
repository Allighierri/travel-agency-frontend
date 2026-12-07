import { useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCountry, useUpdateCountry } from "@/features/countries/api";
import { CountryForm } from "@/features/countries/pages/CountryForm";

export const CountryEditPage = (): FunctionComponent => {
	const countryId = Number(
		useParams({ from: "/_auth/countries/$countryId" }).countryId
	);
	const { data: country, isPending, isError, error } = useCountry(countryId);
	const updateCountry = useUpdateCountry(countryId);

	if (isPending) return <Loader />;
	if (isError) return <ErrorAlert message={error.message} />;

	// The form mounts after the data has arrived, so defaultValues need no reset().
	return (
		<section>
			<PageHeader title={`Країна «${country.name}»`} />
			<CountryForm
				defaultValues={{ name: country.name }}
				submitLabel="Зберегти"
				onSubmit={updateCountry.mutateAsync}
			/>
		</section>
	);
};
