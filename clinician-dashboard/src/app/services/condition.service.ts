import { Injectable } from '@angular/core';
import {HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConditionService {
  constructor(private http: HttpClient) {}
  getNameOfActiveConditionByPatientId(patientId: string): Observable<string | null> {
    return this.http.get<any>('https://run.mocky.io/v3/e86aaa8c-8de7-4b20-b1b5-3f99131b1e1c').pipe(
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
