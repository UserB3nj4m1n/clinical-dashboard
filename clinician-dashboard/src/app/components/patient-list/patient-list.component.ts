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
    const allConditions = this.conditionService['conditions'];
    let i = 0;

    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data.map((patient) => {
          let condition = 'None';
          if (allConditions.length > 0) {
            condition = allConditions[i].name;
            i++;
            if (i >= allConditions.length) {
              i = 0;
            }
          }
          return {
            ...patient,
            condition,
          };
        });
      },
      error: (error) => {
        console.error('Error fetching patients', error);
      },
    });
  }
}
