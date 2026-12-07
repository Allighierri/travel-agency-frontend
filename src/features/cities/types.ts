// GET /v1/cities, see CityResponseDTO in travel-agency-api
export type City = {
	id: number;
	name: string;
	country: { id: number; name: string };
};
