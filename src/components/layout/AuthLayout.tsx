import { Navigate, Outlet } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { getAuthToken, useAuthStore } from "@/store/auth";

// A 401 answer clears the token in the store, and this layout then opens /login.
export const AuthLayout = (): FunctionComponent => {
	const token = useAuthStore((state) => state.token);
	if (!token && !getAuthToken()) return <Navigate replace to="/login" />;
	return <Outlet />;
};
