import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private patientsUrl = 'https://run.mocky.io/v3/390abf50-c369-428f-8c23-77fd0867a5f2';
  private conditionsUrl = 'https://run.mocky.io/v3/fcb372c4-de7e-4641-9829-0f090618fe89';

  constructor(private http: HttpClient) {}

  getPatients(): Observable<Patient[]> {
    return this.http.get<any>(`${this.patientsUrl}`).pipe(
      map((data) => this.mapToPatients(data))
    );
  }

  private mapToPatients(fhirData: any): Patient[] {
    return fhirData.entry.map((entry: any) => {
      console.log(entry);
      const resource = entry.resource;
      return {
        id: resource?.id,
        name: {
          family: resource?.name[0]?.family || 'Unknown',
          given: resource?.name[0]?.given || ['Unknown']
        },
        gender: resource?.gender || 'Unknown',
        birthDate: resource?.birthDate || 'Unknown',
        condition: '[Excercise 1]',
      };
    });
  }
}