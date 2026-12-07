import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { type DefaultValues, useFieldArray, useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { Field } from "@/components/forms/Field";
import { FormError } from "@/components/forms/FormError";
import {
	buttonClass,
	dangerButtonClass,
	inputClass,
	secondaryButtonClass,
} from "@/components/ui/styles";
import type { Hotel } from "@/features/hotels/types";
import type { TourOperator } from "@/features/tourOperators/types";
import {
	toTourInput,
	tourSchema,
	type TourFormValues,
} from "@/features/tours/schema";
import type { TourInput } from "@/features/tours/types";
import { applyServerErrors } from "@/lib/forms";

type TourFormProps = {
	hotels: Array<Hotel>;
	tourOperators: Array<TourOperator>;
	defaultValues?: DefaultValues<TourFormValues>;
	submitLabel: string;
	onSubmit: (input: TourInput) => Promise<unknown>;
};

const emptyTour: DefaultValues<TourFormValues> = {
	name: "",
	description: "",
	durationDays: Number.NaN,
	basePrice: Number.NaN,
	hotels: [],
};

export const TourForm = ({
	hotels,
	tourOperators,
	defaultValues = emptyTour,
	submitLabel,
	onSubmit,
}: TourFormProps): FunctionComponent => {
	const {
		control,
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<TourFormValues>({
		resolver: zodResolver(tourSchema),
		defaultValues,
	});
	const route = useFieldArray({ control, name: "hotels" });

	const submit = async (values: TourFormValues): Promise<void> => {
		try {
			await onSubmit(toTourInput(values));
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
			<Field
				error={errors.tourOperatorId?.message}
				id="tourOperatorId"
				label="Туроператор"
			>
				<select
					aria-invalid={Boolean(errors.tourOperatorId)}
					className={inputClass}
					id="tourOperatorId"
					{...register("tourOperatorId", { valueAsNumber: true })}
				>
					<option value="">Оберіть туроператора</option>
					{tourOperators.map((operator) => (
						<option key={operator.id} value={operator.id}>
							{operator.name}
						</option>
					))}
				</select>
			</Field>
			<Field
				error={errors.durationDays?.message}
				id="durationDays"
				label="Тривалість, днів"
			>
				<input
					aria-invalid={Boolean(errors.durationDays)}
					className={inputClass}
					id="durationDays"
					type="number"
					{...register("durationDays", { valueAsNumber: true })}
				/>
			</Field>
			<Field
				error={errors.basePrice?.message}
				id="basePrice"
				label="Базова ціна, грн"
			>
				<input
					aria-invalid={Boolean(errors.basePrice)}
					className={inputClass}
					id="basePrice"
					step="0.01"
					type="number"
					{...register("basePrice", { valueAsNumber: true })}
				/>
			</Field>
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
			<fieldset className="col-span-2 flex flex-col gap-3 rounded-md border border-slate-200 p-4">
				<legend className="px-1 text-sm font-medium text-slate-700">
					Маршрут: готелі в порядку відвідування
				</legend>
				{errors.hotels?.message ? (
					<span className="text-sm text-red-600">{errors.hotels.message}</span>
				) : null}
				{route.fields.map((field, index) => (
					<div key={field.id} className="flex items-start gap-2">
						<span className="w-6 pt-2 text-sm text-slate-500">
							{index + 1}.
						</span>
						<div className="flex-1">
							<Field
								error={errors.hotels?.[index]?.hotelId?.message}
								id={`hotel-${index}`}
								label={`Готель ${index + 1}`}
							>
								<select
									aria-invalid={Boolean(errors.hotels?.[index]?.hotelId)}
									className={inputClass}
									id={`hotel-${index}`}
									{...register(`hotels.${index}.hotelId`, {
										valueAsNumber: true,
									})}
								>
									<option value="">Оберіть готель</option>
									{hotels.map((hotel) => (
										<option key={hotel.id} value={hotel.id}>
											{hotel.name}, {hotel.city.name}
										</option>
									))}
								</select>
							</Field>
						</div>
						<button
							className={`${secondaryButtonClass} mt-6`}
							disabled={index === 0}
							type="button"
							onClick={() => {
								route.move(index, index - 1);
							}}
						>
							↑
						</button>
						<button
							className={`${dangerButtonClass} mt-6`}
							type="button"
							onClick={() => {
								route.remove(index);
							}}
						>
							Прибрати
						</button>
					</div>
				))}
				<button
					className={`${secondaryButtonClass} self-start`}
					type="button"
					onClick={() => {
						route.append({ hotelId: Number.NaN });
					}}
				>
					Додати готель
				</button>
			</fieldset>
			<div className="col-span-2 flex gap-3">
				<button className={buttonClass} disabled={isSubmitting} type="submit">
					{isSubmitting ? "Збереження…" : submitLabel}
				</button>
				<Link className={secondaryButtonClass} to="/tours">
					Скасувати
				</Link>
			</div>
		</form>
	);
};
