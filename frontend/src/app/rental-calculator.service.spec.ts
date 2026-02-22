import { TestBed } from '@angular/core/testing';

import { RentalCalculatorService } from './rental-calculator.service';

describe('RentalCalculatorService', () => {
  let service: RentalCalculatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RentalCalculatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
