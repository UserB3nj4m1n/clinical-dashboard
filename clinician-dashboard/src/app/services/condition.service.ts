import { Injectable } from '@angular/core';
import { Condition } from '../models/condition';

@Injectable({
  providedIn: 'root',
})
export class ConditionService {
  private conditions: Condition[] = [
    {
      id: '1',
      referencePatient: 'Patient/1',
      name: 'Diabetes',
      date: '2024-01-01',
      status: 'active',
    },
    {
      id: '2',
      referencePatient: 'Patient/2',
      name: 'Hypertension',
      date: '2023-12-01',
      status: 'active',
    },
    {
      id: '3',
      referencePatient: 'Patient/3',
      name: 'Asthma',
      date: '2024-02-15',
      status: 'active',
    },
  ];

  getNameOfActiveConditionByPatientId(patientId: string): string | null {
    for (let i = 0; i < this.conditions.length; i++) {
      let c = this.conditions[i];
      if (
        c.referencePatient === `Patient/${patientId}` &&
        c.status === 'active'
      ) {
        return c.name;
      }
    }
    return null;
  }
}
