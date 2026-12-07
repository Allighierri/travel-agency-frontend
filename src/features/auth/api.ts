import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiError, type ApiResponse } from "@/lib/axios";
import type { LoginInput } from "@/features/auth/types";
import { useAuthStore } from "@/store/auth";

// The backend answers with data: "Bearer <jwt>".
const login = async (input: LoginInput): Promise<string> => {
	const response = await apiClient.post<ApiResponse<string>>(
		"/auth/login",
		input
	);
	return response.data.data;
};

export const useLogin = (): UseMutationResult<string, ApiError, LoginInput> => {
	const setToken = useAuthStore((state) => state.setToken);
	const navigate = useNavigate();
	return useMutation({
		mutationFn: login,
		onSuccess: async (token) => {
			setToken(token);
			await navigate({ to: "/tours" });
		},
	});
};
