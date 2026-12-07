import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCities } from "@/features/cities/api";
import { useCreateHotel } from "@/features/hotels/api";
import { HotelForm } from "@/features/hotels/pages/HotelForm";

export const HotelCreatePage = (): FunctionComponent => {
	const cities = useCities();
	const createHotel = useCreateHotel();

	if (cities.isPending) return <Loader />;
	if (cities.isError) return <ErrorAlert message={cities.error.message} />;

	return (
		<section>
			<PageHeader title="Новий готель" />
			<HotelForm
				cities={cities.data}
				submitLabel="Створити"
				onSubmit={createHotel.mutateAsync}
			/>
		</section>
	);
};
