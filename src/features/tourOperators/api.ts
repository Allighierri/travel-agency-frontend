import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import apiClient, { type ApiResponse } from "@/lib/axios";
import type { TourOperator } from "@/features/tourOperators/types";

const fetchTourOperators = async (): Promise<Array<TourOperator>> => {
	const response =
		await apiClient.get<ApiResponse<Array<TourOperator>>>("/tour-operators");
	return response.data.data;
};

// The tour form shows the tour operators in a select.
export const useTourOperators = (): UseQueryResult<Array<TourOperator>> =>
	useQuery({ queryKey: ["tour-operators"], queryFn: fetchTourOperators });
