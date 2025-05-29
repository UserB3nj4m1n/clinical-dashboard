import { Component, OnInit } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatCardModule } from '@angular/material/card'; 
import { pieCondition } from '../../models/pie';
import { PieConditionService } from '../../services/pie-condition.service';

@Component({
  selector: 'app-pie',
  standalone: true,
  imports: [ 
    NgxChartsModule,
    MatCardModule 
  ],
  templateUrl: './pie.component.html',
  styleUrl: './pie.component.scss'
})
export class PieComponent implements OnInit {
  data: pieCondition[] = [];

  constructor(private pieConditionService: PieConditionService) { }

  ngOnInit(): void {
    this.pieConditionService.getPieConditions().subscribe((pieData) => {
      this.data = pieData;
      console.log(this.data);
    });
  }
}