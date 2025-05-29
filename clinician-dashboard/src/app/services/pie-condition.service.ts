import { Injectable } from '@angular/core';
import { Condition } from '../models/condition';
import { pieCondition } from '../models/pie';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PieConditionService {
  private conditionsUrl = 'https://run.mocky.io/v3/e86aaa8c-8de7-4b20-b1b5-3f99131b1e1c';

  constructor(private http: HttpClient) {}

  getPieConditions(): Observable<pieCondition[]> {
    return this.http.get<any>(this.conditionsUrl).pipe(
      map((data) => {
        const conditions: Condition[] = data.entry.map((entry: any) => ({
          id: entry.resource.id,
          referencePatient: entry.resource.subject.reference.replace('Patient/', ''),
          name: entry.resource.code.coding[0].display,
          date: entry.resource.recordedDate,
          status: entry.resource.clinicalStatus.coding[0].code
        }));

        const counts: { [key: string]: number } = {};
        conditions.forEach(condition => {
          counts[condition.name] = (counts[condition.name] || 0) + 1;
        });

        return Object.keys(counts).map(name => ({
          name: name,
          value: counts[name]
        }));
      })
    );
  }
}