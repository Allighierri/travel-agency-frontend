import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/lib/axios";

// Shows the 400 errors of the backend validator next to the form fields.
// An error without a field, such as 409 or 403, goes to root.server.
export const applyServerErrors = <T extends FieldValues>(
	error: unknown,
	setError: UseFormSetError<T>
): void => {
	const apiError =
		error instanceof ApiError ? error : new ApiError("Невідома помилка");
	const fields = Object.entries(apiError.fieldErrors);
	for (const [field, message] of fields) {
		setError(field as Path<T>, { type: "server", message });
	}
	setError("root.server", {
		type: "server",
		message:
			fields.length > 0 ? "Сервер відхилив дані форми" : apiError.message,
	});
};
