import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';
import { PatientService } from '../../services/patient.service';

import { ConditionService } from '../../services/condition.service';
import { Patient } from '../../models/patient.model'; // Adjust path if needed
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-patient-list',
  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    MatGridListModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.scss',
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];

  constructor(
    private patientService: PatientService,
    private conditionService: ConditionService
  ) {}

  ngOnInit(): void {
    this.patientService.getPatients().subscribe({
      next: (patients) => {
        this.patients = patients;

        const conditionRequests = this.patients.map((patient) =>
          this.conditionService.getNameOfActiveConditionByPatientId(patient.id)
        );
        forkJoin(conditionRequests).subscribe({
          next: (conditions) => {
            conditions.forEach((condition, index) => {
              this.patients[index].condition = of(
                condition || 'No active condition'
              );
            });
          },
        });
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  selectPatient(patient: any) {
    this.patientService.setSelectedPatient(patient);
  }
}
