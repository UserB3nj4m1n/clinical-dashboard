import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Patient } from '../models/patient.model';
import { ConditionService } from './condition.service';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private patientsUrl = 'patients.json';
  private conditionsUrl = 'conditions.json';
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
        condition: '',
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
