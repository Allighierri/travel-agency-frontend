import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { secondaryButtonClass } from "@/components/ui/styles";
import { useAuthStore } from "@/store/auth";

const navLinkClass =
	"rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100";
const activeLinkClass = "bg-sky-50 font-medium text-sky-700";

export const AppHeader = (): FunctionComponent => {
	const token = useAuthStore((state) => state.token);
	const logout = useAuthStore((state) => state.logout);

	return (
		<header className="border-b border-slate-200 bg-white">
			<div className="mx-auto flex max-w-6xl items-center gap-2 px-6 py-3">
				<span className="mr-6 font-semibold text-sky-700">Travel Agency</span>
				<nav className="flex flex-1 gap-1">
					<Link
						activeProps={{ className: activeLinkClass }}
						className={navLinkClass}
						to="/tours"
					>
						Тури
					</Link>
					<Link
						activeProps={{ className: activeLinkClass }}
						className={navLinkClass}
						to="/hotels"
					>
						Готелі
					</Link>
					<Link
						activeProps={{ className: activeLinkClass }}
						className={navLinkClass}
						to="/countries"
					>
						Країни
					</Link>
				</nav>
				{token ? (
					<button
						className={secondaryButtonClass}
						type="button"
						onClick={logout}
					>
						Вийти
					</button>
				) : (
					<Link className={secondaryButtonClass} to="/login">
						Увійти
					</Link>
				)}
			</div>
		</header>
	);
};
