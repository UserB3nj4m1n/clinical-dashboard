import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { PatientService } from '../../services/patient.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ConditionService } from '../../services/condition.service';
import { Patient } from '../../models/patient.model';
import { forkJoin, map, of, switchMap} from 'rxjs';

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
  destroyRef = inject(DestroyRef);
  // Filip
  cols = 4;

  constructor(
    private patientService: PatientService,
    private conditionService: ConditionService,
    private breakpointObserver: BreakpointObserver
  ) {

    // START  - Filip UI - pocet product cards na stranu
    this.breakpointObserver.observe([
      Breakpoints.XSmall,
      Breakpoints.Small,
      Breakpoints.Medium,
      Breakpoints.Large,
      Breakpoints.XLarge
    ]).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(result => {
      if (result.matches) {
        if (result.breakpoints[Breakpoints.XSmall]) {
          this.cols = 1;
        } else if (result.breakpoints[Breakpoints.Small]) {
          this.cols = 2;
        } else if (result.breakpoints[Breakpoints.Medium]) {
          this.cols = 3;
        } else if (result.breakpoints[Breakpoints.Large]) {
          this.cols = 4;
        } else {
          this.cols = 5;
        }
      }
    });
  }
  // KONIEC Filip

  ngOnInit(): void {
    this.patientService.getPatients().pipe(
      takeUntilDestroyed(this.destroyRef),
      switchMap((patients: Patient[]) =>
        forkJoin(
          patients.map(patient =>
            this.conditionService.getNameOfActiveConditionByPatientId(patient.id).pipe(
              map(condition => ({
                ...patient,
                condition: condition? condition : 'No current condition'
              }))
            )
          )
        )
      )
    ).subscribe((patients: Patient[]) => {
      this.patients = patients;
    });
  }

  selectPatient(patient: any) {
    this.patientService.setSelectedPatient(patient);
  }
}
