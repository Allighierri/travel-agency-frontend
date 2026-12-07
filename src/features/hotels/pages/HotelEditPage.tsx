import { useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Loader } from "@/components/ui/Loader";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCities } from "@/features/cities/api";
import { useHotel, useUpdateHotel } from "@/features/hotels/api";
import { HotelForm } from "@/features/hotels/pages/HotelForm";

export const HotelEditPage = (): FunctionComponent => {
	const hotelId = Number(useParams({ from: "/_auth/hotels/$hotelId" }).hotelId);
	const hotel = useHotel(hotelId);
	const cities = useCities();
	const updateHotel = useUpdateHotel(hotelId);

	// The select gets its value only if the options are already there.
	if (hotel.isPending || cities.isPending) return <Loader />;
	if (hotel.isError) return <ErrorAlert message={hotel.error.message} />;
	if (cities.isError) return <ErrorAlert message={cities.error.message} />;

	const { name, description, phone, email, address, city } = hotel.data;
	return (
		<section>
			<PageHeader title={`Готель «${name}»`} />
			<HotelForm
				cities={cities.data}
				submitLabel="Зберегти"
				defaultValues={{
					name,
					description,
					phone,
					email,
					address,
					cityId: city.id,
				}}
				onSubmit={updateHotel.mutateAsync}
			/>
		</section>
	);
};
