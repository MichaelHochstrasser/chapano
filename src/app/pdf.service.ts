import {Injectable} from '@angular/core';
import jsPDF from 'jspdf';
import {RentalCalculatorService} from './rental-calculator.service';
import {RentalInput} from "./RentalInput";

@Injectable({providedIn: 'root'})
export class PdfService {

  constructor(private calc: RentalCalculatorService) {
  }

  generateContract(input: RentalInput): void {
    const doc = new jsPDF();
    const {rows, total} = this.calc.calculate(input);

    const pageHeight = 280;
    let y = 30;

    const ensurePage = (space = 10) => {
      if (y + space > pageHeight) {
        doc.addPage();
        y = 30;
      }
    };

    /* =========================
       TITEL
    ========================= */
    doc.setFontSize(18);
    doc.text('Mietvertrag', 20, y);
    y += 8;

    doc.setFontSize(10);
    doc.text('Chalet-Panorama - 6084 Hasliberg-Wasserwendi', 20, y);
    y += 10;

    /* =========================
       VERMIETER
    ========================= */
    doc.setFontSize(12);
    doc.text('Vermieter', 20, y);
    y += 6;

    doc.setFontSize(10);
    doc.text([
      'Dr.med. Jürg Hochstrasser',
      'Butzenstrasse 50 - CH 8038 Zürich',
      '',
      '+41 444 81 81 41 Tel Privat',
      '+41 444 81 81 81 Tel Praxis',
      '+41 79 638 81 81 Mobile',
      '',
      'info@chalet-panorama.ch'
    ], 20, y);
    y += 40;

    /* =========================
       MIETER
    ========================= */
    ensurePage(30);
    doc.setFontSize(12);
    doc.text('Mieter', 20, y);
    y += 6;

    doc.setFontSize(10);
    doc.text(
      [
        `${input.tenant.firstname} ${input.tenant.lastname}`,
        input.tenant.addressline,
        `${input.tenant.zip} ${input.tenant.place}`,
        `Email: ${input.tenant.email}`,
        `Mobile: ${input.tenant.mobile}`
      ],
      20,
      y
    );
    y += 30;

    /* =========================
       MIETOBJEKT
    ========================= */
    ensurePage(60);
    doc.setFontSize(12);
    doc.text('Mietobjekt', 20, y);
    y += 6;

    doc.setFontSize(9);
    doc.text(
      'Freistehendes, möbliertes Chalet zur Alleinbenützung. 4 Schlafzimmer, 10 Betten. '
      + '1 Wohnraum 50m2 mit einer 10m langen Fensterfront und prächtiger Aussicht auf die '
      + 'Berner Oberländer Alpen vom Brienzersee bis ins Grimselgebiet. Integrierte Küche – '
      + 'Essbereich – Arbeitstisch und Sitzecke am Cheminée. Zugang auf die breite, um das '
      + 'ganze Haus reichende Terrasse. 2 Toilettenräume mit WC, eines mit Bad. Bett- und '
      + 'Küchenwäsche sind im Haus, Badetücher müssen mitgebracht werden. Haustiere sind erlaubt. '
      + 'Internet über WLAN gratis.\n\n'
      + 'Es hat mindestens 3 Parkplätze auf der Privatstrasse oder vor dem Haus. Bei Schnee müssen '
      + 'die Parkplätze vom Gast selber freigeschaufelt werden. Alternativ können Sie die Strasse '
      + 'vom Taxibetrieb Willi Schaad 033 971 66 33 für etwa 170 CHF, auf ihre Kosten, bis zum Haus '
      + 'pflügen lassen. Aber Vorsicht: Es kann über Nacht locker einen Meter Neuschnee geben. '
      + 'Dann ist ihr Auto unten beim Chalet blockiert und Willi Schaad wird keine Zeit finden das '
      + 'Strässlein zu pflügen, da wichtigere Räumungen anstehen. Die meisten Gäste lassen bei '
      + 'Schneefall ihr Fahrzeug am Anfang des Strässleins und tragen ihre Sachen die 100 Meter '
      + 'hinunter. Meteo News auf meteoschweiz.ch - Remember: kein Parkieren in der Umgebung '
      + 'ausserhalb unserer Privatstrasse, diese sind alle Privateigentum.',
      20,
      y,
      {maxWidth: 170}
    );
    y += 55;

    /* =========================
       Aufenthaltdetails
    ========================= */

    // sicherstellen, dass doc & y definiert sind
    ensurePage(60);
    doc.setFontSize(12);
    doc.text('Aufenthaltsdetails', 20, y);
    doc.setFontSize(9);
    y += 6;

    const arrivalFormatted = new Date(input.arrivalDate).toLocaleDateString();
    const departureFormatted = new Date(input.departureDate).toLocaleDateString();

    const labelX = 20;   // linke Spalte (Bezeichnungen)
    const valueX = 120;  // rechte Spalte (Werte)
    const lineHeight = 6;

// erste Zeile: Anreise
    doc.text('Anreisetag:', labelX, y);
    doc.text(`${arrivalFormatted} ab 14:00 Uhr`, valueX, y);
    y += lineHeight;

// zweite Zeile: Abreise
    doc.text('Abreisetag:', labelX, y);
    doc.text(`${departureFormatted} bis 10:00 Uhr`, valueX, y);
    y += lineHeight;

// dritte Zeile: Erwachsene
    doc.text('Anzahl Erwachsene:', labelX, y);
    doc.text(`${input.adults}`, valueX, y);
    y += lineHeight;

// vierte Zeile: Kinder
    doc.text('Anzahl Kinder 6-16:', labelX, y);
    doc.text(`${input.children}`, valueX, y);
    y += lineHeight;

// fünfte Zeile: Autos
    doc.text('Autos:', labelX, y);
    doc.text(`${input.autos}`, valueX, y);
    y += lineHeight + 6; // Abstand zur nächsten Sektion


    /* =========================
       KOSTENÜBERSICHT (wie zuvor)
    ========================= */
    ensurePage(60);
    doc.setFontSize(12);
    doc.text('Kostenübersicht (CHF)', 20, y);
    y += 8;

    doc.setFontSize(10);
    doc.text('Position', 20, y);
    doc.text('Menge', 110, y, {align: 'right'});
    doc.text('Einzelpreis', 145, y, {align: 'right'});
    doc.text('Total', 180, y, {align: 'right'});

    y += 4;
    doc.line(20, y, 190, y);
    y += 6;

    rows.forEach(r => {
      ensurePage(8);
      doc.text(r.label, 20, y);
      doc.text(String(r.qty), 110, y, {align: 'right'});
      doc.text(r.unit.toFixed(2), 145, y, {align: 'right'});
      doc.text(r.total.toFixed(2), 180, y, {align: 'right'});
      y += 6;
    });

    doc.line(20, y, 190, y);
    y += 8;

    doc.setFontSize(12);
    doc.text('Gesamtbetrag CHF', 20, y);
    doc.text(total.toFixed(2), 180, y, {align: 'right'});
    y += 6;

    doc.setFontSize(9);
    doc.text(
      'Die Vermietung ist von der Mehrwertsteuer befreit.\nAlle Beträge in Schweizer Franken (CHF).',
      20,
      y
    );

    y += 14;

    /* =========================
       ZAHLUNG
    ========================= */
    ensurePage(60);
    doc.setFontSize(12);
    doc.text('Zahlung', 20, y);
    y += 6;

    doc.setFontSize(9);
    doc.text(
      'Der Gesamtbetrag ist normalerweise 3 Monate vor Mietbeginn zu überweisen.\n\n'
      + 'Einzahlung in Schweizer Franken (CHF) auf: Zürcher Kantonalbank - CH-8010 Zürich\n'
      + 'IBAN CH36 0070 0111 7003 0336 0\n\n'
      + 'ZKB Postkonto 80-151-4\n'
      + 'BLZ Swift Code ZKBKCHZZ80A (Clearing Nr.700)\n'
      + 'lautend auf Dr.med.Jürg Hochstrasser - CH-8038 Zürich\n\n'
      + 'Eine Bestätigung dieses Mietvertrags per Email gilt als rechtskräftige Unterschrift.\n\n'
      + 'Stornierung\n'
      + 'Eine Stornierung kann bis zum Zahlungsdatum ohne Kosten erfolgen. Nach der Zahlung der Miete '
      + 'ist normalerweise keine Stornierung mehr vorgesehen. Es wird empfohlen, eine Reiseversicherung '
      + 'abzuschliessen. Wir möchten der Unsitte von z.B. Airbnb entgegen wirken, wo sich Gäste an '
      + 'mehreren Lokalitäten anmelden, um dann kurz vor Reiseantritt die überzähligen wieder zu '
      + 'stornieren. Allerdings hatten wir bisher nie Probleme damit. Können sie die Ferien nicht '
      + 'antreten, so werden wir versuchen das Chalet anderwärtig zu vermieten und bei Erfolg, ihnen '
      + 'den Mietpreis zurückzuerstatten.',
      20,
      y,
      {maxWidth: 170}
    );
    y += 85;

    /* =========================
       MIETBEDINGUNGEN
    ========================= */
    ensurePage(80);
    doc.setFontSize(12);
    doc.text('Mietbedingungen', 20, y);
    y += 6;

    doc.setFontSize(9);
    doc.text(
      '1. Eine Orientierung zu den Parkplätzen und zur Schneeräumung sind unter Mietobjekt beschrieben.\n\n'
      + '2. Sie sind verpflichtet, uns alle Probleme im Wohn- Küchen- Sanitär- und Heizungsbereich '
      + '"in Kürze" und direkt per Telefon und auch per Email zu melden.\n\n'
      + '3. Bagatellen, wie z.B. zerbrochenes Geschirr, können Sie uns per Abschluss Email mitteilen.\n\n'
      + '4. Das Chalet darf nur von derjenigen Anzahl Personen bewohnt werden, die im Mietvertrag '
      + 'erwähnt sind. Für unerwartete Übernachtungen können Sie uns per Email informieren (zusätzliche Kosten betreffen nur die Bettwäsche und die Kurtaxen). Die maximale Anzahl Erwachsene und Kinder 6-16 Jahren ist 10.\n\n'
      + '5. Wir schätzen es sehr, wenn unsere Gäste 1-2 Tage nach ihrer Ankunft uns ein kurzes Email '
      + 'zustellen. Ebenso finden wir es hilfreich, ein Email nach ihrer Abreise zu erhalten, mit einem kleinen Echo, über ihren Aufenthalt und was Probleme machte.\n\n'
      + '6. Wo dieser Vertrag keine besonderen Bestimmungen enthält, gelten die Artikel 253 bis 274 '
      + 'des Schweizerischen Obligationenrechts. Gerichtsstand ist Zürich.',
      20,
      y,
      {maxWidth: 170}
    );

    doc.save('mietvertrag-chalet.pdf');
  }
}
