import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { getAuthToken } from "@/store/auth";

// A pathless layout: every route inside _auth/ needs a token.
export const Route = createFileRoute("/_auth")({
	beforeLoad: () => {
		if (!getAuthToken()) {
			// TanStack Router redirects by throwing
			// eslint-disable-next-line @typescript-eslint/only-throw-error
			throw redirect({ to: "/login" });
		}
	},
	component: AuthLayout,
});
