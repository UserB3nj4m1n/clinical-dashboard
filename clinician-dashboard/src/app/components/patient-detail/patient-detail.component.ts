import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../services/patient.service';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import {MatStepperModule} from '@angular/material/stepper';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatStepperModule,
  ],
  templateUrl: './patient-detail.component.html',
  styleUrl: './patient-detail.component.scss',
})
export class PatientDetailComponent implements OnInit {
  patient: any;
  patientConditions: any[] = [];
  constructor(private patientService: PatientService) {}
  ngOnInit() {
    this.patient = this.patientService.getSelectedPatient();
    if (this.patient && this.patient.id) {
      this.patientService
        .getConditionsByPatientId(this.patient.id)
        .subscribe((conds) => {
          this.patientConditions = conds;
        });
    }
  }
}
