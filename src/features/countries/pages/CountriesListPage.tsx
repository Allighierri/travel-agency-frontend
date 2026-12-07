import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import {
	buttonClass,
	cellClass,
	dangerButtonClass,
	secondaryButtonClass,
	tableClass,
} from "@/components/ui/styles";
import { useCountries, useDeleteCountry } from "@/features/countries/api";
import type { Country } from "@/features/countries/types";

export const CountriesListPage = (): FunctionComponent => {
	const { data: countries, isPending, isError, error } = useCountries();
	const deleteCountry = useDeleteCountry();

	const handleDelete = (country: Country): void => {
		if (window.confirm(`Видалити країну «${country.name}»?`)) {
			deleteCountry.mutate(country.id);
		}
	};

	return (
		<section>
			<PageHeader
				title="Країни"
				action={
					<Link className={buttonClass} to="/countries/new">
						Додати країну
					</Link>
				}
			/>
			{deleteCountry.isError ? (
				<ErrorAlert message={deleteCountry.error.message} />
			) : null}
			{isPending ? <Loader /> : null}
			{isError ? <ErrorAlert message={error.message} /> : null}
			{countries ? (
				<table className={tableClass}>
					<thead>
						<tr>
							<th className={cellClass}>ID</th>
							<th className={cellClass}>Назва</th>
							<th className={cellClass}>Міста</th>
							<th className={cellClass} />
						</tr>
					</thead>
					<tbody>
						{countries.map((country) => (
							<tr key={country.id}>
								<td className={cellClass}>{country.id}</td>
								<td className={cellClass}>{country.name}</td>
								<td className={cellClass}>
									{country.cities.map((city) => city.name).join(", ")}
								</td>
								<td className={`${cellClass} flex justify-end gap-2`}>
									<Link
										className={secondaryButtonClass}
										params={{ countryId: String(country.id) }}
										to="/countries/$countryId"
									>
										Редагувати
									</Link>
									<button
										className={dangerButtonClass}
										disabled={deleteCountry.isPending}
										type="button"
										onClick={() => {
											handleDelete(country);
										}}
									>
										Видалити
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			) : null}
		</section>
	);
};
