import { Component, OnInit } from '@angular/core';
import {BuchungService} from "../buchung.service";
import {CommonModule} from "@angular/common";
import {TableModule} from "primeng/table";
import {ButtonModule} from "primeng/button";
import {HttpClientModule} from "@angular/common/http";
import {Ripple} from "primeng/ripple";
import {CardModule} from "primeng/card";

@Component({
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    Ripple,
    CardModule
  ],
  templateUrl: './buchung-list.component.html'
})
export class BuchungListComponent implements OnInit {

  buchungen: any[] = [];

  constructor(private service: BuchungService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    // @ts-ignore
    this.service.getBuchungen().subscribe(b => this.buchungen = b);
  }

  confirm(b: any) {
    this.service.confirm(b.ID).subscribe(() => this.load());
  }

  vertragOut(b: any) {
    this.service.vertragOut(b.ID).subscribe(() => this.load());
  }

  vertragIn(b: any) {
    this.service.vertragIn(b.ID).subscribe(() => this.load());
  }

  bezahlt(b: any) {
    this.service.bezahlt(b.ID).subscribe(() => this.load());
  }
}
