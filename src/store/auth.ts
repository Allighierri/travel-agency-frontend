import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
	// JWT without the "Bearer " prefix
	token: string | null;
	setToken: (token: string) => void;
	logout: () => void;
};

const withoutBearer = (token: string): string =>
	token.replace(/^Bearer\s+/i, "");

// The token survives a page reload: persist keeps it in localStorage.
export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			token: null,
			setToken: (token): void => {
				set({ token: withoutBearer(token) });
			},
			logout: (): void => {
				set({ token: null });
			},
		}),
		{ name: "travel-agency-auth" }
	)
);

// A token from the login page wins over the one from .env.
export const getAuthToken = (): string | null =>
	useAuthStore.getState().token || import.meta.env.VITE_API_AUTH_TOKEN || null;
