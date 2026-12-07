import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiError, type ApiResponse } from "@/lib/axios";
import type { Tour, TourInput } from "@/features/tours/types";

const tourKeys = {
	all: ["tours"] as const,
	detail: (id: number) => ["tours", id] as const,
};

const fetchTours = async (): Promise<Array<Tour>> => {
	const response = await apiClient.get<ApiResponse<Array<Tour>>>("/tours");
	return response.data.data;
};

const fetchTour = async (id: number): Promise<Tour> => {
	const response = await apiClient.get<ApiResponse<Tour>>(`/tours/${id}`);
	return response.data.data;
};

const createTour = async (input: TourInput): Promise<Tour> => {
	const response = await apiClient.post<ApiResponse<Tour>>("/tours", input);
	return response.data.data;
};

const updateTour = async (id: number, input: TourInput): Promise<Tour> => {
	const response = await apiClient.patch<ApiResponse<Tour>>(
		`/tours/${id}`,
		input
	);
	return response.data.data;
};

const deleteTour = async (id: number): Promise<void> => {
	await apiClient.delete(`/tours/${id}`);
};

export const useTours = (): UseQueryResult<Array<Tour>> =>
	useQuery({ queryKey: tourKeys.all, queryFn: fetchTours });

export const useTour = (id: number): UseQueryResult<Tour> =>
	useQuery({ queryKey: tourKeys.detail(id), queryFn: () => fetchTour(id) });

export const useCreateTour = (): UseMutationResult<
	Tour,
	ApiError,
	TourInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: createTour,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: tourKeys.all });
			await navigate({ to: "/tours" });
		},
	});
};

export const useUpdateTour = (
	id: number
): UseMutationResult<Tour, ApiError, TourInput> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: (input: TourInput) => updateTour(id, input),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: tourKeys.all });
			await navigate({ to: "/tours" });
		},
	});
};

export const useDeleteTour = (): UseMutationResult<void, ApiError, number> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: deleteTour,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: tourKeys.all });
		},
	});
};
