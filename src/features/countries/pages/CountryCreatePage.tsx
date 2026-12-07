import type { FunctionComponent } from "@/common/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCreateCountry } from "@/features/countries/api";
import { CountryForm } from "@/features/countries/pages/CountryForm";

export const CountryCreatePage = (): FunctionComponent => {
	const createCountry = useCreateCountry();
	return (
		<section>
			<PageHeader title="Нова країна" />
			<CountryForm
				submitLabel="Створити"
				onSubmit={createCountry.mutateAsync}
			/>
		</section>
	);
};
