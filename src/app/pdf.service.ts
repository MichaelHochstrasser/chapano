import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import { RentalCalculatorService } from './rental-calculator.service';
import {RentalInput} from "./contract/RentalInput";

@Injectable({ providedIn: 'root' })
export class PdfService {

  constructor(private calc: RentalCalculatorService) {}

  generateContract(input: RentalInput): void {
    const doc = new jsPDF();
    const { rows, total } = this.calc.calculate(input);

    let y = 15;

    /* =========================
       Titel
    ========================= */
    doc.setFontSize(16);
    doc.text('Mietvertrag Chalet', 105, y, { align: 'center' });

    y += 12;
    doc.setFontSize(10);

    /* =========================
       Basisangaben
    ========================= */
    doc.text(`Anzahl Nächte: ${input.nights}`, 20, y);
    y += 6;
    doc.text(`Erwachsene: ${input.adults}`, 20, y);
    y += 6;
    doc.text(`Kinder (6–16 Jahre): ${input.children}`, 20, y);

    y += 10;

    /* =========================
       Kostenübersicht
    ========================= */
    doc.setFontSize(12);
    doc.text('Kostenübersicht (CHF)', 20, y);

    y += 8;
    doc.setFontSize(10);

    // Tabellenkopf
    doc.text('Position', 20, y);
    doc.text('Menge', 110, y, { align: 'right' });
    doc.text('Einzelpreis', 145, y, { align: 'right' });
    doc.text('Total', 180, y, { align: 'right' });

    y += 4;
    doc.setLineWidth(0.3);
    doc.line(20, y, 190, y);
    y += 6;

    // Tabellenzeilen
    rows.forEach(r => {
      doc.text(r.label, 20, y);
      doc.text(String(r.qty), 110, y, { align: 'right' });
      doc.text(r.unit.toFixed(2), 145, y, { align: 'right' });
      doc.text(r.total.toFixed(2), 180, y, { align: 'right' });
      y += 6;

      // Seitenumbruch falls nötig
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    y += 2;
    doc.line(20, y, 190, y);
    y += 8;

    /* =========================
       Gesamttotal
    ========================= */
    doc.setFontSize(12);
    doc.text('Gesamtbetrag CHF', 20, y);
    doc.text(total.toFixed(2), 180, y, { align: 'right' });

    y += 14;

    /* =========================
       Hinweise
    ========================= */
    doc.setFontSize(9);
    doc.text(
      'Dusch- und Badetücher sind vom Mieter selbst mitzubringen.\n' +
      'Die Vermietung ist von der Mehrwertsteuer befreit.\n' +
      'Alle Beträge in Schweizer Franken (CHF).',
      20,
      y
    );

    y += 16;

    /* =========================
       Zahlung / Schluss
    ========================= */
    doc.text(
      'Der Gesamtbetrag ist vor Anreise zu begleichen.\n' +
      'Dieser Mietvertrag ist ohne Unterschrift gültig.',
      20,
      y
    );

    /* =========================
       Datei speichern
    ========================= */
    doc.save('mietvertrag-chalet.pdf');
  }
}
