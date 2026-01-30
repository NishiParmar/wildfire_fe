import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
@Component({
  selector: 'app-timeline-chart',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './timeline-chart.component.html',
  styleUrl: './timeline-chart.component.scss'
})
export class TimelineChartComponent implements OnInit , OnChanges{
  view: any[] = [700, 300];
  @Input() chartData: any[] = [];
  multi :any=[]
  // options
  legend: boolean = true;
  showLabels: boolean = true;
  animations: boolean = true;
  xAxis: boolean = true;
  yAxis: boolean = true;
  showYAxisLabel: boolean = true;
  showXAxisLabel: boolean = true;
  xLineAxisLabel: string = 'Date';
  yLineAxisLabel: string = 'Risk';
  timeline: boolean = true;


  constructor() {
    let data =  this.multi
     Object.assign(this, { data });
   }
 
   onSelect(data:any): void {
    //  console.log('Item clicked', JSON.parse(JSON.stringify(data)));
   }

   ngOnInit(): void {
     this.multi = this.chartData;
   }

   ngOnChanges(changes: SimpleChanges) {
    if(changes['chartData'].currentValue.length > 0){
      this.multi = changes['chartData'].currentValue
    }
   }
 
   onActivate(data:any): void {
    //  console.log('Activate', JSON.parse(JSON.stringify(data)));
   }
 
   onDeactivate(data:any): void {
    //  console.log('Deactivate', JSON.parse(JSON.stringify(data)));
   }
}

