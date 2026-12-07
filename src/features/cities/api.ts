import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import apiClient, { type ApiResponse } from "@/lib/axios";
import type { City } from "@/features/cities/types";

const fetchCities = async (): Promise<Array<City>> => {
	const response = await apiClient.get<ApiResponse<Array<City>>>("/cities");
	return response.data.data;
};

// The hotel form shows the cities in a select.
export const useCities = (): UseQueryResult<Array<City>> =>
	useQuery({ queryKey: ["cities"], queryFn: fetchCities });
