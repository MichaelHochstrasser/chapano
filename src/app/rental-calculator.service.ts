// rental-calculator.service.ts
import { Injectable } from '@angular/core';
import {RentalInput} from "./contract/RentalInput";

@Injectable({ providedIn: 'root' })
export class RentalCalculatorService {

  calculate(input: RentalInput) {
    const chalet = 180 * input.nights;
    const utilities = 50 * input.nights;
    const laundry = 20 * (input.adults + input.children);
    const cleaning = 150;
    const taxAdults = 3 * input.adults * input.nights;
    const taxChildren = 1.5 * input.children * input.nights;

    const total =
      chalet +
      utilities +
      laundry +
      cleaning +
      taxAdults +
      taxChildren;

    return {
      chalet,
      utilities,
      laundry,
      cleaning,
      taxAdults,
      taxChildren,
      total
    };
  }
}
