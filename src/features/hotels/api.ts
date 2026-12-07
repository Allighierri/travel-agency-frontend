import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiError, type ApiResponse } from "@/lib/axios";
import type { Hotel, HotelInput } from "@/features/hotels/types";

const hotelKeys = {
	all: ["hotels"] as const,
	detail: (id: number) => ["hotels", id] as const,
};

const fetchHotels = async (): Promise<Array<Hotel>> => {
	const response = await apiClient.get<ApiResponse<Array<Hotel>>>("/hotels");
	return response.data.data;
};

const fetchHotel = async (id: number): Promise<Hotel> => {
	const response = await apiClient.get<ApiResponse<Hotel>>(`/hotels/${id}`);
	return response.data.data;
};

const createHotel = async (input: HotelInput): Promise<Hotel> => {
	const response = await apiClient.post<ApiResponse<Hotel>>("/hotels", input);
	return response.data.data;
};

const updateHotel = async (id: number, input: HotelInput): Promise<Hotel> => {
	const response = await apiClient.patch<ApiResponse<Hotel>>(
		`/hotels/${id}`,
		input
	);
	return response.data.data;
};

const deleteHotel = async (id: number): Promise<void> => {
	await apiClient.delete(`/hotels/${id}`);
};

export const useHotels = (): UseQueryResult<Array<Hotel>> =>
	useQuery({ queryKey: hotelKeys.all, queryFn: fetchHotels });

export const useHotel = (id: number): UseQueryResult<Hotel> =>
	useQuery({ queryKey: hotelKeys.detail(id), queryFn: () => fetchHotel(id) });

export const useCreateHotel = (): UseMutationResult<
	Hotel,
	ApiError,
	HotelInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: createHotel,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: hotelKeys.all });
			await navigate({ to: "/hotels" });
		},
	});
};

export const useUpdateHotel = (
	id: number
): UseMutationResult<Hotel, ApiError, HotelInput> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: (input: HotelInput) => updateHotel(id, input),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: hotelKeys.all });
			await navigate({ to: "/hotels" });
		},
	});
};

export const useDeleteHotel = (): UseMutationResult<void, ApiError, number> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: deleteHotel,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: hotelKeys.all });
		},
	});
};
