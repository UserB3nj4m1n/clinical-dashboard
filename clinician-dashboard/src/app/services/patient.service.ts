import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Patient } from '../models/patient.model';
import { ConditionService } from './condition.service';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private patientsUrl =
    'https://run.mocky.io/v3/5213ebe8-bec6-42cf-9bae-651e1b7b9714';
  private conditionsUrl =
    'https://run.mocky.io/v3/e86aaa8c-8de7-4b20-b1b5-3f99131b1e1c';
  private selectedPatient: any = null;

  constructor(
    private http: HttpClient,
    private conditionService: ConditionService
  ) {}

  getPatients(): Observable<Patient[]> {
    return this.http
      .get<any>(`${this.patientsUrl}`)
      .pipe(map((data) => this.mapToPatients(data)));
  }

  private mapToPatients(fhirData: any): Patient[] {
    return fhirData.entry.map((entry: any) => {
      console.log(entry);
      const resource = entry.resource;
      return {
        id: resource?.id,
        name: {
          family: resource?.name[0]?.family || 'Unknown',
          given: resource?.name[0]?.given || ['Unknown'],
        },
        gender: resource?.gender || 'Unknown',
        birthDate: resource?.birthDate || 'Unknown',
        condition: this.conditionService.getNameOfActiveConditionByPatientId(
          resource?.id
        ),
      };
    });
  }

  setSelectedPatient(patient: any) {
    this.selectedPatient = patient;
  }

  getSelectedPatient() {
    return this.selectedPatient;
  }

  getConditionsByPatientId(patientId: string): Observable<any[]> {
    return this.http.get<any>(this.conditionsUrl).pipe(
      map((data) => {
        if (!data.entry) return [];
        const patientRef = `Patient/${patientId}`;
        return data.entry
          .filter(
            (entry: any) => entry.resource.subject.reference === patientRef
          )
          .map((entry: any) => entry.resource);
      })
    );
  }
}
