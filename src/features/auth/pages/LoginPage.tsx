import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { Field } from "@/components/forms/Field";
import { FormError } from "@/components/forms/FormError";
import { buttonClass, inputClass } from "@/components/ui/styles";
import { useLogin } from "@/features/auth/api";
import { loginSchema, type LoginFormValues } from "@/features/auth/schema";

export const LoginPage = (): FunctionComponent => {
	const loginMutation = useLogin();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: "", password: "" },
	});

	const submit = (values: LoginFormValues): void => {
		loginMutation.mutate(values);
	};

	return (
		<section className="mx-auto mt-16 max-w-sm rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
			<h1 className="mb-1 text-2xl font-semibold text-slate-800">Вхід</h1>
			<p className="mb-6 text-sm text-slate-500">
				Обліковий запис працівника турагенції
			</p>
			<form
				noValidate
				className="flex flex-col gap-4"
				onSubmit={handleSubmit(submit)}
			>
				<FormError message={loginMutation.error?.message} />
				<Field error={errors.email?.message} id="email" label="Email">
					<input
						aria-invalid={Boolean(errors.email)}
						autoComplete="username"
						className={inputClass}
						id="email"
						type="email"
						{...register("email")}
					/>
				</Field>
				<Field error={errors.password?.message} id="password" label="Пароль">
					<input
						aria-invalid={Boolean(errors.password)}
						autoComplete="current-password"
						className={inputClass}
						id="password"
						type="password"
						{...register("password")}
					/>
				</Field>
				<button
					className={buttonClass}
					disabled={loginMutation.isPending}
					type="submit"
				>
					{loginMutation.isPending ? "Вхід…" : "Увійти"}
				</button>
			</form>
		</section>
	);
};
