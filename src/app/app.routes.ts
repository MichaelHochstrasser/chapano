import { Routes } from '@angular/router';
import {ContractComponent} from "./contract/contract.component";
import {CalendarViewComponent} from "./calendar-view/calendar-view.component";
import {BuchungListComponent} from "./buchung-list/buchung-list.component";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'calendar',
    pathMatch: 'full'
  },
  {
    path: 'contract',
    component: ContractComponent
  },
  {
    path: 'list',
    component: BuchungListComponent
  },
  {
    path: 'calendar',
    component: CalendarViewComponent
  }
];
