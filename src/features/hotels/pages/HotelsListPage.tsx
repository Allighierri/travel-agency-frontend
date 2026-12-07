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
import { useDeleteHotel, useHotels } from "@/features/hotels/api";
import type { Hotel } from "@/features/hotels/types";

export const HotelsListPage = (): FunctionComponent => {
	const { data: hotels, isPending, isError, error } = useHotels();
	const deleteHotel = useDeleteHotel();

	const handleDelete = (hotel: Hotel): void => {
		if (window.confirm(`Видалити готель «${hotel.name}»?`)) {
			deleteHotel.mutate(hotel.id);
		}
	};

	return (
		<section>
			<PageHeader
				title="Готелі"
				action={
					<Link className={buttonClass} to="/hotels/new">
						Додати готель
					</Link>
				}
			/>
			{deleteHotel.isError ? (
				<ErrorAlert message={deleteHotel.error.message} />
			) : null}
			{isPending ? <Loader /> : null}
			{isError ? <ErrorAlert message={error.message} /> : null}
			{hotels ? (
				<table className={tableClass}>
					<thead>
						<tr>
							<th className={cellClass}>Назва</th>
							<th className={cellClass}>Місто</th>
							<th className={cellClass}>Адреса</th>
							<th className={cellClass}>Контакти</th>
							<th className={cellClass} />
						</tr>
					</thead>
					<tbody>
						{hotels.map((hotel) => (
							<tr key={hotel.id}>
								<td className={cellClass}>{hotel.name}</td>
								<td className={cellClass}>
									{hotel.city.name}, {hotel.city.country.name}
								</td>
								<td className={cellClass}>
									{hotel.address.street}, {hotel.address.house}
								</td>
								<td className={cellClass}>
									{hotel.phone}
									<br />
									{hotel.email}
								</td>
								<td className={`${cellClass} flex justify-end gap-2`}>
									<Link
										className={secondaryButtonClass}
										params={{ hotelId: String(hotel.id) }}
										to="/hotels/$hotelId"
									>
										Редагувати
									</Link>
									<button
										className={dangerButtonClass}
										disabled={deleteHotel.isPending}
										type="button"
										onClick={() => {
											handleDelete(hotel);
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
