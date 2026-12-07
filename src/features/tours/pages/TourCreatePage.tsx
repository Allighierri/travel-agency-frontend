import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import { useHotels } from "@/features/hotels/api";
import { useTourOperators } from "@/features/tourOperators/api";
import { useCreateTour } from "@/features/tours/api";
import { TourForm } from "@/features/tours/pages/TourForm";

export const TourCreatePage = (): FunctionComponent => {
	const hotels = useHotels();
	const tourOperators = useTourOperators();
	const createTour = useCreateTour();

	if (hotels.isPending || tourOperators.isPending) return <Loader />;
	if (hotels.isError) return <ErrorAlert message={hotels.error.message} />;
	if (tourOperators.isError)
		return <ErrorAlert message={tourOperators.error.message} />;

	return (
		<section>
			<PageHeader title="Новий тур" />
			<TourForm
				hotels={hotels.data}
				submitLabel="Створити"
				tourOperators={tourOperators.data}
				onSubmit={createTour.mutateAsync}
			/>
		</section>
	);
};
