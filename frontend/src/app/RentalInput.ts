// rental.model.ts
import {Tenant} from "./Tenant";

export interface RentalInput {
  adults: number;
  children: number;
  nights: number;
  tenant: Tenant;
  arrivalDate: string; // YYYY-MM-DD
  departureDate: string; // YYYY-MM-DD
  autos: number;
}
