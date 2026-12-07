import type { FunctionComponent } from "@/common/types";

type PageHeaderProps = { title: string; action?: React.ReactNode };

export const PageHeader = ({
	title,
	action,
}: PageHeaderProps): FunctionComponent => (
	<div className="mb-6 flex items-center justify-between">
		<h1 className="text-2xl font-semibold text-slate-800">{title}</h1>
		{action}
	</div>
);
