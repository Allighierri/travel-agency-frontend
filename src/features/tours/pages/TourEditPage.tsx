import { useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import { useHotels } from "@/features/hotels/api";
import { useTourOperators } from "@/features/tourOperators/api";
import { useTour, useUpdateTour } from "@/features/tours/api";
import { TourForm } from "@/features/tours/pages/TourForm";

export const TourEditPage = (): FunctionComponent => {
	const tourId = Number(useParams({ from: "/_auth/tours/$tourId" }).tourId);
	const tour = useTour(tourId);
	const hotels = useHotels();
	const tourOperators = useTourOperators();
	const updateTour = useUpdateTour(tourId);

	if (tour.isPending || hotels.isPending || tourOperators.isPending) {
		return <Loader />;
	}
	if (tour.isError) return <ErrorAlert message={tour.error.message} />;
	if (hotels.isError) return <ErrorAlert message={hotels.error.message} />;
	if (tourOperators.isError) {
		return <ErrorAlert message={tourOperators.error.message} />;
	}

	const { name, description, durationDays, basePrice, tourOperator } =
		tour.data;
	const route = [...tour.data.hotels]
		.sort((a, b) => a.visitOrder - b.visitOrder)
		.map(({ hotel }) => ({ hotelId: hotel.id }));

	return (
		<section>
			<PageHeader title={`Тур «${name}»`} />
			<TourForm
				hotels={hotels.data}
				submitLabel="Зберегти"
				tourOperators={tourOperators.data}
				defaultValues={{
					name,
					description,
					durationDays,
					basePrice,
					tourOperatorId: tourOperator.id,
					hotels: route,
				}}
				onSubmit={updateTour.mutateAsync}
			/>
		</section>
	);
};
