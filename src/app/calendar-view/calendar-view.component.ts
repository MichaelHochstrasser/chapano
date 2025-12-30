import { Component, OnInit } from '@angular/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import {FullCalendarModule} from "@fullcalendar/angular";
import {BuchungService} from "../buchung.service";
import {CommonModule} from "@angular/common";
import {HttpClientModule} from "@angular/common/http";

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FullCalendarModule,
  ],
  template: `
      <full-calendar [options]="calendarOptions"></full-calendar>
  `
})
export class CalendarViewComponent implements OnInit {

  calendarOptions: any = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    events: []
  };

  constructor(private service: BuchungService) {}

  ngOnInit() {
    // @ts-ignore
    this.service.getBuchungen().subscribe(buchungen => {
      // @ts-ignore
      this.calendarOptions.events = buchungen
        .filter(b => b.Sta == 0)
        .map(b => ({
        title: `${b.Vor} ${b.Nam}`,
        start: `${b.BegDat}T${b.BegZei}`,
        end: `${b.EndDat}T${b.EndZei}`
      }));
    });
  }
}
