import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BuchungService {
  baseUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  getBuchungen() {
    return this.http.get<any[]>(`${this.baseUrl}/buchungen`);
  }

  confirm(id: number) {
    return this.http.post(`${this.baseUrl}/buchungen/${id}/confirm`, {});
  }

  vertragOut(id: number) {
    return this.http.post(`${this.baseUrl}/buchungen/${id}/vertrag_out`, {});
  }

  vertragIn(id: number) {
    return this.http.post(`${this.baseUrl}/buchungen/${id}/vertrag_in`, {});
  }

  bezahlt(id: number) {
    return this.http.post(`${this.baseUrl}/buchungen/${id}/bezahlt`, {});
  }
}
