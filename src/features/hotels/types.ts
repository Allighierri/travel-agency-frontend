export type Address = {
	city: string;
	street: string;
	house: number;
};

// GET /v1/hotels and GET /v1/hotels/:id, see HotelResponseDTO in travel-agency-api
export type Hotel = {
	id: number;
	name: string;
	description: string;
	phone: string;
	email: string;
	address: Address;
	city: { id: number; name: string; country: { id: number; name: string } };
};

// Body of POST /v1/hotels and PATCH /v1/hotels/:id
export type HotelInput = {
	cityId: number;
	name: string;
	description: string;
	phone: string;
	email: string;
	address: Address;
};
