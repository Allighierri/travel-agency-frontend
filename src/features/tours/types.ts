type HotelInRoute = {
	visitOrder: number;
	hotel: {
		id: number;
		name: string;
		city: { id: number; name: string; country: { id: number; name: string } };
	};
};

// GET /v1/tours and GET /v1/tours/:id, see TourResponseDTO in travel-agency-api
export type Tour = {
	id: number;
	name: string;
	description: string;
	durationDays: number;
	basePrice: number;
	tourOperator: { id: number; name: string };
	author: { id: number; name: string | null; email: string };
	hotels: Array<HotelInRoute>;
	departures: Array<{
		id: number;
		departureDate: string;
		returnDate: string;
		price: number;
	}>;
};

// Body of POST /v1/tours and PATCH /v1/tours/:id. hotels replaces the whole route.
export type TourInput = {
	tourOperatorId: number;
	name: string;
	description: string;
	durationDays: number;
	basePrice: number;
	hotels: Array<{ hotelId: number; visitOrder: number }>;
};
