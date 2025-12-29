import { Component } from '@angular/core';
import {PdfService} from "../pdf.service";
import {RentalInput} from "../RentalInput";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-contract',
  templateUrl: './contract.component.html',
  imports: [
    FormsModule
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
  nights = 7;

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
      }
    };
    this.pdfService.generateContract(rentalInput);
  }
}
