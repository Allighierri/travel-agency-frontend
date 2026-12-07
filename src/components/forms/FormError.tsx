import type { FunctionComponent } from "@/common/types";
import { ErrorAlert } from "@/components/ui/ErrorAlert";

type FormErrorProps = { message?: string };

export const FormError = ({ message }: FormErrorProps): FunctionComponent =>
	message ? <ErrorAlert message={message} /> : null;
