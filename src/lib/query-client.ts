import { QueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/lib/axios";

// Every query and mutation fails with ApiError: see the response interceptor in lib/axios.ts.
declare module "@tanstack/react-query" {
	interface Register {
		defaultError: ApiError;
	}
}

// A 4xx answer will not change on a retry, so only network and 5xx errors are retried.
const shouldRetry = (failureCount: number, error: ApiError): boolean =>
	failureCount < 2 && (error.status === undefined || error.status >= 500);

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: shouldRetry,
			staleTime: 30_000,
		},
	},
});
