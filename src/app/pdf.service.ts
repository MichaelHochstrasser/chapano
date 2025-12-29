// pdf.service.ts
import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import { RentalCalculatorService } from './rental-calculator.service';
import {RentalInput} from "./contract/RentalInput";

@Injectable({ providedIn: 'root' })
export class PdfService {

  constructor(private calc: RentalCalculatorService) {}

  generateContract(input: RentalInput) {
    const doc = new jsPDF();
    const costs = this.calc.calculate(input);

    let y = 15;

    doc.setFontSize(14);
    doc.text('Mietvertrag Chalet', 105, y, { align: 'center' });

    y += 10;
    doc.setFontSize(10);

    doc.text(`Anzahl Nächte: ${input.nights}`, 20, y);
    y += 6;
    doc.text(`Erwachsene: ${input.adults}`, 20, y);
    y += 6;
    doc.text(`Kinder (6–16): ${input.children}`, 20, y);

    y += 10;
    doc.setFontSize(11);
    doc.text('Kostenübersicht (CHF)', 20, y);

    y += 8;
    doc.setFontSize(10);

    const rows = [
      ['Chalet pro Nacht', costs.chalet],
      ['Strom / Heizung / Holz', costs.utilities],
      ['Bett- & Küchenwäsche', costs.laundry],
      ['Endreinigung', costs.cleaning],
      ['Kurtaxe Erwachsene', costs.taxAdults],
      ['Kurtaxe Kinder', costs.taxChildren]
    ];

    rows.forEach(([label, value]) => {
      // @ts-ignore
      doc.text(label, 20, y);
      // @ts-ignore
      doc.text(value.toFixed(2), 180, y, { align: 'right' });
      y += 6;
    });

    y += 6;
    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 8;

    doc.setFontSize(12);
    doc.text('Total CHF', 20, y);
    doc.text(costs.total.toFixed(2), 180, y, { align: 'right' });

    y += 15;
    doc.setFontSize(9);
    doc.text(
      'Dusch- und Badetücher sind vom Mieter mitzubringen.\n' +
      'Der Betrag ist vor Anreise zu begleichen.',
      20,
      y
    );

    doc.save('mietvertrag-chalet.pdf');
  }
}
