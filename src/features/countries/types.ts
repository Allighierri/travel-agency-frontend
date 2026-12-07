// GET /v1/countries and GET /v1/countries/:id, see CountryResponseDTO in travel-agency-api
export type Country = {
	id: number;
	name: string;
	cities: Array<{ id: number; name: string }>;
};

// Body of POST /v1/countries and PATCH /v1/countries/:id
export type CountryInput = {
	name: string;
};
