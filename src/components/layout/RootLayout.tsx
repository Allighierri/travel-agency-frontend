import { Outlet } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { AppHeader } from "@/components/layout/AppHeader";

export const RootLayout = (): FunctionComponent => (
	<div className="min-h-screen bg-slate-50">
		<AppHeader />
		<main className="mx-auto max-w-6xl px-6 py-8">
			<Outlet />
		</main>
	</div>
);
