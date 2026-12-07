import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { Field } from "@/components/forms/Field";
import { FormError } from "@/components/forms/FormError";
import {
	buttonClass,
	inputClass,
	secondaryButtonClass,
} from "@/components/ui/styles";
import {
	countrySchema,
	type CountryFormValues,
} from "@/features/countries/schema";
import { applyServerErrors } from "@/lib/forms";

type CountryFormProps = {
	defaultValues?: CountryFormValues;
	submitLabel: string;
	onSubmit: (values: CountryFormValues) => Promise<unknown>;
};

export const CountryForm = ({
	defaultValues = { name: "" },
	submitLabel,
	onSubmit,
}: CountryFormProps): FunctionComponent => {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm({ resolver: zodResolver(countrySchema), defaultValues });

	const submit = async (values: CountryFormValues): Promise<void> => {
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
		}
	};

	return (
		<form
			noValidate
			className="flex max-w-xl flex-col gap-4"
			onSubmit={handleSubmit(submit)}
		>
			<FormError message={errors.root?.["server"]?.message} />
			<Field error={errors.name?.message} id="name" label="Назва">
				<input
					aria-invalid={Boolean(errors.name)}
					className={inputClass}
					id="name"
					{...register("name")}
				/>
			</Field>
			<div className="flex gap-3">
				<button className={buttonClass} disabled={isSubmitting} type="submit">
					{isSubmitting ? "Збереження…" : submitLabel}
				</button>
				<Link className={secondaryButtonClass} to="/countries">
					Скасувати
				</Link>
			</div>
		</form>
	);
};
