import { Component } from '@angular/core';
import {PdfService} from "../pdf.service";
import {RentalInput} from "../RentalInput";
import {FormsModule} from "@angular/forms";
import {CardModule} from "primeng/card";

@Component({
  selector: 'app-contract',
  templateUrl: './contract.component.html',
  imports: [
    FormsModule,
    CardModule
  ],
  standalone: true
})
export class ContractComponent {

  // Mieterdaten
  firstname = 'Rahel';
  lastname = 'Haldimann';
  addressline = 'Im Winkel 9';
  zip = '8911';
  place = 'Rifferswil';
  email = 'rahel.haldimann@gmail.com';
  mobile = '079 771 49 76';

  // Mietdetails
  adults = 2;
  children = 1;
  autos = 2;

  // Datum
  arrivalDate!: string; // z.B. 2025-02-08
  departureDate!: string; // z.B. 2025-02-15

  get nights(): number {
    if (this.arrivalDate && this.departureDate) {
      const start = new Date(this.arrivalDate);
      const end = new Date(this.departureDate);
      const diffTime = end.getTime() - start.getTime();
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  }

  constructor(private pdfService: PdfService) {}

  generatePdf() {
    const rentalInput: RentalInput = {
      adults: this.adults,
      children: this.children,
      nights: this.nights,
      tenant: {
        firstname: this.firstname,
        lastname: this.lastname,
        addressline: this.addressline,
        zip: this.zip,
        place: this.place,
        email: this.email,
        mobile: this.mobile,
      },
      arrivalDate: this.arrivalDate,
      departureDate: this.departureDate,
      autos: this.autos
    };
    this.pdfService.generateContract(rentalInput);
  }
}
