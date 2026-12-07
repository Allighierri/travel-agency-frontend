import axios, { isAxiosError } from "axios";
import { getAuthToken, useAuthStore } from "@/store/auth";

// Shape of the success response of travel-agency-api: { message, data }.
export type ApiResponse<T> = {
	message: string;
	data: T;
};

// Shape of the error response of travel-agency-api.
type ApiErrorBody = {
	errorMessage?: string;
	errors?: Array<string> | null;
	errorsValidation?: Array<Record<string, string>> | null;
};

// An HTTP error with the server message and the errors of each field.
export class ApiError extends Error {
	public readonly status: number | undefined;
	public readonly fieldErrors: Record<string, string>;

	public constructor(
		message: string,
		status?: number,
		fieldErrors: Record<string, string> = {}
	) {
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.fieldErrors = fieldErrors;
	}
}

const toApiError = (error: unknown): ApiError => {
	if (!isAxiosError<ApiErrorBody>(error)) {
		return new ApiError(error instanceof Error ? error.message : String(error));
	}
	const body = error.response?.data;
	const fieldErrors = Object.assign(
		{},
		...(body?.errorsValidation ?? [])
	) as Record<string, string>;
	const message = body?.errors?.[0] ?? body?.errorMessage ?? error.message;
	return new ApiError(message, error.response?.status, fieldErrors);
};

const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

// The token is read on every request, so a new sign-in applies at once.
apiClient.interceptors.request.use((config) => {
	const token = getAuthToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

apiClient.interceptors.response.use(
	(response) => {
		// checkJwt on the server sends a fresh JWT in the `token` header of every response.
		const freshToken: unknown = response.headers["token"];
		if (typeof freshToken === "string" && useAuthStore.getState().token) {
			useAuthStore.getState().setToken(freshToken);
		}
		return response;
	},
	(error: unknown) => {
		const apiError = toApiError(error);
		console.error("API Error:", apiError.status, apiError.message);
		if (apiError.status === 401) {
			useAuthStore.getState().logout();
		}
		return Promise.reject(apiError);
	}
);

export default apiClient;
