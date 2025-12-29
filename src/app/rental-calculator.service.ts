// rental-calculator.service.ts
import { Injectable } from '@angular/core';
import {RentalInput} from "./contract/RentalInput";

@Injectable({ providedIn: 'root' })
export class RentalCalculatorService {

// rental-calculator.service.ts
  calculate(input: RentalInput) {
    const positions = [
      {
        label: 'Chalet pro Nacht',
        qty: input.nights,
        unit: 180
      },
      {
        label: 'Strom / Heizung / Holz',
        qty: input.nights,
        unit: 50
      },
      {
        label: 'Bett- & Küchenwäsche',
        qty: input.adults + input.children,
        unit: 20
      },
      {
        label: 'Endreinigung',
        qty: 1,
        unit: 150
      },
      {
        label: 'Kurtaxe Erwachsene',
        qty: input.adults * input.nights,
        unit: 3
      },
      {
        label: 'Kurtaxe Kinder (6–16)',
        qty: input.children * input.nights,
        unit: 1.5
      }
    ];

    const rows = positions.map(p => ({
      ...p,
      total: p.qty * p.unit
    }));

    const total = rows.reduce((sum, r) => sum + r.total, 0);

    return { rows, total };
  }
}
