# Travel Agency Frontend

Лабораторна робота №8-9 з дисципліни "Конструювання програмного забезпечення". Це клієнт для REST API турагенції [travel-agency-api](https://github.com/Allighierri/travel-agency-api). Проєкт побудовано на [se-frontend-boilerplate](https://github.com/University-of-Intelligent-Technologies/se-frontend-boilerplate). Він використовує React 19, TypeScript, Vite, TanStack Router, TanStack Query, React Hook Form, Zod, Zustand і Tailwind CSS.

## Запуск

Спершу запустіть бекенд за інструкцією з README репозиторію travel-agency-api. API має слухати `http://localhost:4000/v1`.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Застосунок відкривається на `http://localhost:5173`. Увійдіть з email `admin@admin.com` і паролем `pass1`.

Перевірки коду:

```bash
pnpm lint
pnpm build
```

## Змінні оточення

| Змінна                | Значення                   | Призначення                                        |
| --------------------- | -------------------------- | -------------------------------------------------- |
| `VITE_API_BASE_URL`   | `http://localhost:4000/v1` | Адреса API для `baseURL` в Axios                   |
| `VITE_API_AUTH_TOKEN` | порожньо                   | JWT з Postman без префікса `Bearer`, необов'язково |

Файл `.env` не потрапляє в git, бо може містити токен. Шаблон лежить у `.env.example`.

## Функціонал

- Список, створення, редагування і видалення для трьох сутностей. Це тури, готелі та країни.
- Форма туру дозволяє скласти маршрут з готелів. Готелі додаються, прибираються і переставляються вгору. Порядок у списку стає полем `visitOrder`.
- Форма готелю показує міста в select. Форма туру так само показує туроператорів і готелі.
- Кожна форма перевіряє дані схемою Zod до відправлення. Помилки 400 від валідатора бекенду з'являються під відповідними полями.
- Сторінка `/login` отримує JWT через `POST /v1/auth/login`. Токен зберігається в Zustand і переживає перезавантаження сторінки.
- Без токена сторінки сутностей переадресовують на `/login`.

## Структура

```
src/
  lib/axios.ts             інстанс Axios та інтерцептори
  lib/query-client.ts      QueryClient і тип помилки за замовчуванням
  lib/forms.ts             перенесення помилок сервера у форму
  store/auth.ts            Zustand-стор з токеном
  features/<entity>/
    types.ts               типи відповіді та тіла запиту
    api.ts                 хуки TanStack Query
    schema.ts              схема Zod
    pages/                 сторінки та форма
  routes/                  файлові маршрути TanStack Router
    _auth.tsx              макет, що вимагає токен
    _auth/tours/index.tsx  /tours
    _auth/tours/new.tsx    /tours/new
    _auth/tours/$tourId.tsx /tours/1
```

Для `hotels` і `countries` маршрути мають ту саму будову. Каталоги `features/cities` і `features/tourOperators` містять лише хук списку для select.

## Конфігурація Axios

Файл `src/lib/axios.ts`. Інтерцептор запиту бере токен зі стору на кожен запит, тому новий вхід діє одразу. Інтерцептор відповіді перетворює будь-яку помилку на `ApiError` з повідомленням сервера та помилками полів.

```ts
const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

apiClient.interceptors.request.use((config) => {
	const token = getAuthToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

apiClient.interceptors.response.use(
	(response) => {
		const freshToken: unknown = response.headers["token"];
		if (typeof freshToken === "string" && useAuthStore.getState().token) {
			useAuthStore.getState().setToken(freshToken);
		}
		return response;
	},
	(error: unknown) => {
		const apiError = toApiError(error);
		console.error("API Error:", apiError.status, apiError.message);
		if (apiError.status === 401) {
			useAuthStore.getState().logout();
		}
		return Promise.reject(apiError);
	}
);
```

`getAuthToken` повертає токен зі стору. Якщо стор порожній, функція бере `VITE_API_AUTH_TOKEN`.

## Хуки TanStack Query

Приклад з `src/features/countries/api.ts`. Ключ `["countries"]` є префіксом ключа `["countries", id]`. Тому одна інвалідація оновлює і список, і картку країни.

```ts
const countryKeys = {
	all: ["countries"] as const,
	detail: (id: number) => ["countries", id] as const,
};

export const useCountries = (): UseQueryResult<Array<Country>> =>
	useQuery({ queryKey: countryKeys.all, queryFn: fetchCountries });

export const useUpdateCountry = (
	id: number
): UseMutationResult<Country, ApiError, CountryInput> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: (input: CountryInput) => updateCountry(id, input),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: countryKeys.all });
			await navigate({ to: "/countries" });
		},
	});
};
```

У `src/lib/query-client.ts` тип `ApiError` зареєстровано як `defaultError`. Тому `error.message` у будь-якому хуку має правильний тип без приведень.

## Схема Zod

Схема туру з `src/features/tours/schema.ts` повторює правила `validatorCreateTour` з бекенду. Порожнє числове поле дає `NaN`, і `z.number` показує для нього текст з параметра `error`.

```ts
export const tourSchema = z.object({
	tourOperatorId: z
		.number({ error: "Оберіть туроператора" })
		.int()
		.positive("Оберіть туроператора"),
	name: z
		.string()
		.trim()
		.min(1, "Вкажіть назву туру")
		.max(100, "Назва довша за 100 символів"),
	durationDays: z
		.number({ error: "Вкажіть тривалість у днях" })
		.int("Тривалість має бути цілим числом")
		.min(1, "Тур триває щонайменше 1 день"),
	basePrice: z
		.number({ error: "Вкажіть базову ціну" })
		.positive("Ціна має бути більшою за 0")
		.refine((price) => twoDecimals.test(String(price)), {
			message: "Не більше двох знаків після коми",
		}),
	hotels: z
		.array(z.object({ hotelId: z.number({ error: "Оберіть готель" }).int().positive() }))
		.superRefine((hotels, context) => {
			const seen = new Set<number>();
			hotels.forEach(({ hotelId }, index) => {
				if (seen.has(hotelId)) {
					context.addIssue({
						code: "custom",
						message: "Цей готель уже є в маршруті",
						path: [index, "hotelId"],
					});
				}
				seen.add(hotelId);
			});
		}),
});
```

Форма підключає схему через `zodResolver`:

```ts
const { register, handleSubmit, setError, formState } = useForm<TourFormValues>({
	resolver: zodResolver(tourSchema),
	defaultValues,
});
```

## Скріншоти

Список турів. Відповідь `GET /v1/tours` затримано на 3 секунди, щоб показати індикатор завантаження.

![Індикатор завантаження](docs/screenshots/01-tours-loading.png)

Той самий список після відповіді сервера.

![Список турів](docs/screenshots/02-tours-list.png)

Форма туру після натискання "Створити" з порожніми та хибними полями. Усі помилки показала схема Zod, запит на сервер не пішов.

![Помилки валідації Zod](docs/screenshots/03-tour-form-zod-errors.png)

Сторінка входу.

![Сторінка входу](docs/screenshots/04-login.png)

Вкладка Network у DevTools під час створення країни. Перший `POST /v1/countries` повернув 409, бо країна з такою назвою вже існувала. Другий `POST` повернув 201. Після нього хук інвалідував кеш, і `GET /v1/countries` завантажив новий список.

![Вкладка Network](docs/screenshots/05-devtools-network.png)

## Особливості реалізації та проблеми

**Структура маршрутів.** У прикладі з методички `products.tsx` містить сторінку списку, а `products/$productId.tsx` вкладено в нього. TanStack Router робить такий файл батьківським макетом. Без `<Outlet />` сторінка редагування не відмалюється. Тут кожна сутність має каталог з `index.tsx`, `new.tsx` і `$tourId.tsx`, тому всі три маршрути стоять поруч.

**PATCH замість PUT.** Бекенд оновлює сутності методом `PATCH /v1/<entity>/:id`. Хуки `useUpdate...` надсилають саме `PATCH`.

**Короткий токен.** JWT бекенду живе 15 хвилин. Токен з Postman у `.env` швидко застаріває, тому основний спосіб входу це сторінка `/login`. Middleware `checkJwt` на бекенді видає свіжий токен у заголовку `token` кожної відповіді. Інтерцептор Axios записує його в стор, і сесія не закінчується, поки користувач працює. CORS бекенду відкриває цей заголовок через `exposedHeaders`.

**Відповідь 401.** Інтерцептор очищує токен у сторі. Макет `_auth` підписаний на стор і одразу переводить на `/login`.

**Числа в формах.** `register` з `valueAsNumber` перетворює порожнє поле на `NaN`. Схема ловить `NaN` через параметр `error` у `z.number`. Атрибут `noValidate` на формі вимикає перевірку браузера, щоб усі повідомлення йшли від Zod.

**Форма редагування.** Сторінка показує форму лише після завантаження сутності та списків для select. Тоді `defaultValues` одразу містять дані, і `useEffect` з `reset` з прикладу методички не потрібен. Якщо форма з'явиться раніше за опції select, поле лишиться порожнім.

**Помилки сервера.** Валідатор бекенду повертає 400 з масивом `errorsValidation`. Функція `applyServerErrors` з `src/lib/forms.ts` передає кожну помилку в `setError` відповідного поля. Помилки без поля, наприклад 409 чи 403, з'являються над формою.

**Повторні запити.** TanStack Query за замовчуванням повторює невдалий запит тричі. Відповідь 4xx від повтору не зміниться, тому `query-client.ts` повторює лише помилки мережі та 5xx.

**Аліас `@`.** TypeScript 6 оголосив `baseUrl` застарілим. Аліас задано лише через `paths` у `tsconfig.json` і `resolve.alias` у `vite.config.ts`.
