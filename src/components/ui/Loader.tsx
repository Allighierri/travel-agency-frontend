import type { FunctionComponent } from "@/common/types";

export const Loader = (): FunctionComponent => (
	<div
		aria-live="polite"
		className="flex items-center gap-3 py-10 text-slate-500"
		role="status"
	>
		<span className="h-6 w-6 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
		Завантаження…
	</div>
);
