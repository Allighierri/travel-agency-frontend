import type { FunctionComponent } from "@/common/types";

type FieldProps = {
	id: string;
	label: string;
	error?: string;
	children: React.ReactNode;
};

// A label, the input passed as children and the error of this field.
export const Field = ({
	id,
	label,
	error,
	children,
}: FieldProps): FunctionComponent => (
	<div className="flex flex-col gap-1">
		<label className="text-sm font-medium text-slate-700" htmlFor={id}>
			{label}
		</label>
		{children}
		{error ? (
			<span className="text-sm text-red-600" id={`${id}-error`}>
				{error}
			</span>
		) : null}
	</div>
);
