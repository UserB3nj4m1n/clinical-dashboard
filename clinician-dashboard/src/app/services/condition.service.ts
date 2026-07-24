import { Injectable } from '@angular/core';
import {HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConditionService {
  constructor(private http: HttpClient) {}
  getNameOfActiveConditionByPatientId(patientId: string): Observable<string | null> {
    return this.http.get<any>('conditions.json').pipe(
      map((data) => {
        const conditions = data.entry.map((entry: any) => entry.resource);

        const activeConditions = conditions.filter((c: any) =>
          c.subject.reference === `Patient/${patientId}` &&
          c.clinicalStatus.coding[0].code === 'active' &&
          c.onsetDateTime
        );

        if(activeConditions.length  === 0){
          return null;
        }
        
        const newestCondition = activeConditions.reduce((latest: any, current: any)=> {
          const latestDate = new Date(latest.onsetDateTime);
          const currentDate = new Date(current.onsetDateTime);
          return currentDate > latestDate ? current : latest;
        });
          return newestCondition.code.coding[0].display;
      })
  )}
}
