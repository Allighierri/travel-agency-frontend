import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { type DefaultValues, useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { Field } from "@/components/forms/Field";
import { FormError } from "@/components/forms/FormError";
import {
	buttonClass,
	inputClass,
	secondaryButtonClass,
} from "@/components/ui/styles";
import type { City } from "@/features/cities/types";
import { hotelSchema, type HotelFormValues } from "@/features/hotels/schema";
import { applyServerErrors } from "@/lib/forms";

type HotelFormProps = {
	cities: Array<City>;
	defaultValues?: DefaultValues<HotelFormValues>;
	submitLabel: string;
	onSubmit: (values: HotelFormValues) => Promise<unknown>;
};

const emptyHotel: DefaultValues<HotelFormValues> = {
	name: "",
	description: "",
	phone: "",
	email: "",
	address: { city: "", street: "", house: Number.NaN },
};

export const HotelForm = ({
	cities,
	defaultValues = emptyHotel,
	submitLabel,
	onSubmit,
}: HotelFormProps): FunctionComponent => {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<HotelFormValues>({
		resolver: zodResolver(hotelSchema),
		defaultValues,
	});

	const submit = async (values: HotelFormValues): Promise<void> => {
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
		}
	};

	return (
		<form
			noValidate
			className="grid max-w-3xl grid-cols-2 gap-4"
			onSubmit={handleSubmit(submit)}
		>
			<div className="col-span-2">
				<FormError message={errors.root?.["server"]?.message} />
			</div>
			<Field error={errors.name?.message} id="name" label="Назва">
				<input
					aria-invalid={Boolean(errors.name)}
					className={inputClass}
					id="name"
					{...register("name")}
				/>
			</Field>
			<Field error={errors.cityId?.message} id="cityId" label="Місто">
				<select
					aria-invalid={Boolean(errors.cityId)}
					className={inputClass}
					id="cityId"
					{...register("cityId", { valueAsNumber: true })}
				>
					<option value="">Оберіть місто</option>
					{cities.map((city) => (
						<option key={city.id} value={city.id}>
							{city.name}, {city.country.name}
						</option>
					))}
				</select>
			</Field>
			<Field error={errors.phone?.message} id="phone" label="Телефон">
				<input
					aria-invalid={Boolean(errors.phone)}
					className={inputClass}
					id="phone"
					inputMode="numeric"
					{...register("phone")}
				/>
			</Field>
			<Field error={errors.email?.message} id="email" label="Email">
				<input
					aria-invalid={Boolean(errors.email)}
					className={inputClass}
					id="email"
					type="email"
					{...register("email")}
				/>
			</Field>
			<Field
				error={errors.address?.city?.message ?? errors.address?.message}
				id="address-city"
				label="Адреса: місто"
			>
				<input
					aria-invalid={Boolean(errors.address?.city)}
					className={inputClass}
					id="address-city"
					{...register("address.city")}
				/>
			</Field>
			<div className="grid grid-cols-3 gap-4">
				<div className="col-span-2">
					<Field
						error={errors.address?.street?.message}
						id="address-street"
						label="Вулиця"
					>
						<input
							aria-invalid={Boolean(errors.address?.street)}
							className={inputClass}
							id="address-street"
							{...register("address.street")}
						/>
					</Field>
				</div>
				<Field
					error={errors.address?.house?.message}
					id="address-house"
					label="Будинок"
				>
					<input
						aria-invalid={Boolean(errors.address?.house)}
						className={inputClass}
						id="address-house"
						type="number"
						{...register("address.house", { valueAsNumber: true })}
					/>
				</Field>
			</div>
			<div className="col-span-2">
				<Field
					error={errors.description?.message}
					id="description"
					label="Опис"
				>
					<textarea
						aria-invalid={Boolean(errors.description)}
						className={inputClass}
						id="description"
						rows={4}
						{...register("description")}
					/>
				</Field>
			</div>
			<div className="col-span-2 flex gap-3">
				<button className={buttonClass} disabled={isSubmitting} type="submit">
					{isSubmitting ? "Збереження…" : submitLabel}
				</button>
				<Link className={secondaryButtonClass} to="/hotels">
					Скасувати
				</Link>
			</div>
		</form>
	);
};
