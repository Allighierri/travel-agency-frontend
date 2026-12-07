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
import { useDeleteTour, useTours } from "@/features/tours/api";
import type { Tour } from "@/features/tours/types";

const priceFormat = new Intl.NumberFormat("uk-UA", {
	style: "currency",
	currency: "UAH",
});

const routeOf = (tour: Tour): string =>
	[...tour.hotels]
		.sort((a, b) => a.visitOrder - b.visitOrder)
		.map(({ hotel }) => hotel.city.name)
		.join(" → ");

export const ToursListPage = (): FunctionComponent => {
	const { data: tours, isPending, isError, error } = useTours();
	const deleteTour = useDeleteTour();

	const handleDelete = (tour: Tour): void => {
		if (window.confirm(`Видалити тур «${tour.name}»?`)) {
			deleteTour.mutate(tour.id);
		}
	};

	return (
		<section>
			<PageHeader
				title="Тури"
				action={
					<Link className={buttonClass} to="/tours/new">
						Додати тур
					</Link>
				}
			/>
			{deleteTour.isError ? (
				<ErrorAlert message={deleteTour.error.message} />
			) : null}
			{isPending ? <Loader /> : null}
			{isError ? <ErrorAlert message={error.message} /> : null}
			{tours ? (
				<table className={tableClass}>
					<thead>
						<tr>
							<th className={cellClass}>Назва</th>
							<th className={cellClass}>Туроператор</th>
							<th className={cellClass}>Днів</th>
							<th className={cellClass}>Базова ціна</th>
							<th className={cellClass}>Маршрут</th>
							<th className={cellClass} />
						</tr>
					</thead>
					<tbody>
						{tours.map((tour) => (
							<tr key={tour.id}>
								<td className={cellClass}>{tour.name}</td>
								<td className={cellClass}>{tour.tourOperator.name}</td>
								<td className={cellClass}>{tour.durationDays}</td>
								<td className={cellClass}>
									{priceFormat.format(tour.basePrice)}
								</td>
								<td className={cellClass}>{routeOf(tour)}</td>
								<td className={`${cellClass} flex justify-end gap-2`}>
									<Link
										className={secondaryButtonClass}
										params={{ tourId: String(tour.id) }}
										to="/tours/$tourId"
									>
										Редагувати
									</Link>
									<button
										className={dangerButtonClass}
										disabled={deleteTour.isPending}
										type="button"
										onClick={() => {
											handleDelete(tour);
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
