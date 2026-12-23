export type TripBasicInfo={
    trip_name:string,
    destination:string,
    start_date?:number,
    end_date?:string
}

export type TripType="solo"|"couple"|"friends"|"family";

export type TripTravelInfo={
    total_travellers:number,
    trip_type?:Trip
}
export const currencies = [
  "INR", "USD", "EUR", "GBP", "JPY",
  "AED", "THB", "CAD", "AUD", "SGD"
] as const;

export type Currency = (typeof currencies)[number];

export type TripBudgetInfo={
    budget:number,
    currency:Currency
}
export type TripAdditionalDetail={
    trip_description?:string
}
type Trip = TripBasicInfo &
  TripTravelInfo &
  TripBudgetInfo &
  TripAdditionalDetail;