// rental.model.ts
import {Tenant} from "./Tenant";

export interface RentalInput {
  adults: number;
  children: number;
  nights: number;
  tenant: Tenant;
}
