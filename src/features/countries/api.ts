import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiError, type ApiResponse } from "@/lib/axios";
import type { Country, CountryInput } from "@/features/countries/types";

// ["countries"] covers the list and every ["countries", id], so one invalidation refreshes both.
const countryKeys = {
	all: ["countries"] as const,
	detail: (id: number) => ["countries", id] as const,
};

const fetchCountries = async (): Promise<Array<Country>> => {
	const response =
		await apiClient.get<ApiResponse<Array<Country>>>("/countries");
	return response.data.data;
};

const fetchCountry = async (id: number): Promise<Country> => {
	const response = await apiClient.get<ApiResponse<Country>>(
		`/countries/${id}`
	);
	return response.data.data;
};

const createCountry = async (input: CountryInput): Promise<Country> => {
	const response = await apiClient.post<ApiResponse<Country>>(
		"/countries",
		input
	);
	return response.data.data;
};

const updateCountry = async (
	id: number,
	input: CountryInput
): Promise<Country> => {
	const response = await apiClient.patch<ApiResponse<Country>>(
		`/countries/${id}`,
		input
	);
	return response.data.data;
};

const deleteCountry = async (id: number): Promise<void> => {
	await apiClient.delete(`/countries/${id}`);
};

export const useCountries = (): UseQueryResult<Array<Country>> =>
	useQuery({ queryKey: countryKeys.all, queryFn: fetchCountries });

export const useCountry = (id: number): UseQueryResult<Country> =>
	useQuery({
		queryKey: countryKeys.detail(id),
		queryFn: () => fetchCountry(id),
	});

export const useCreateCountry = (): UseMutationResult<
	Country,
	ApiError,
	CountryInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: createCountry,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: countryKeys.all });
			await navigate({ to: "/countries" });
		},
	});
};

export const useUpdateCountry = (
	id: number
): UseMutationResult<Country, ApiError, CountryInput> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: (input: CountryInput) => updateCountry(id, input),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: countryKeys.all });
			await navigate({ to: "/countries" });
		},
	});
};

export const useDeleteCountry = (): UseMutationResult<
	void,
	ApiError,
	number
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: deleteCountry,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: countryKeys.all });
		},
	});
};
