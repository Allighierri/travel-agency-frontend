import type { FunctionComponent } from "@/common/types";

type ErrorAlertProps = { message: string };

export const ErrorAlert = ({ message }: ErrorAlertProps): FunctionComponent => (
	<p
		className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-700"
		role="alert"
	>
		{message}
	</p>
);
