import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private baseUrl = 'https://hapi.fhir.org/baseR4';

  constructor(private http: HttpClient) {}

  getPatients(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Patient?_count=20`);
  }

  getPatientById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/Patient/${id}`);
  }
}