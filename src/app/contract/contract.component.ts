// contract.component.ts
import { Component } from '@angular/core';
import {PdfService} from "../pdf.service";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-contract',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './contract.component.html'
})
export class ContractComponent {

  adults = 2;
  children = 0;
  nights = 3;

  constructor(private pdf: PdfService) {}

  generatePdf() {
    this.pdf.generateContract({
      adults: this.adults,
      children: this.children,
      nights: this.nights
    });
  }
}
