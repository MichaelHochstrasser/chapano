import { Routes } from '@angular/router';
import {ContractComponent} from "./contract/contract.component";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'contract',
    pathMatch: 'full'
  },
  {
    path: 'contract',
    component: ContractComponent
  }
];
