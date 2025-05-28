import { Injectable } from '@angular/core';
import {HttpClient } from '@angular/common/http';
import { Condition } from '../models/condition';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { PatientService } from './patient.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConditionService {
  constructor(private http: HttpClient, private patientService: PatientService) {}
  getNameOfActiveConditionByPatientId(patientId: string): Observable<string | null> {
    return this.http.get<any>('https://run.mocky.io/v3/e86aaa8c-8de7-4b20-b1b5-3f99131b1e1c').pipe(
      map((data) => {
        const conditions = data.entry.map((entry: any) => entry.resource);
        
        for (let i = 0; i < conditions.length; i++) {
          let c = conditions[i];
          if (
            c.subject.reference === `Patient/${patientId}` &&
            c.clinicalStatus.coding[0].code === 'active'
          ) {
            return c.code.coding[0].display;
          }
        }
        return null;
      })
    );
  }
}
