import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './bar-chart.component.html',
  styleUrl: './bar-chart.component.scss'
})
export class BarChartComponent implements OnInit , OnChanges {
  multi : any=[]
  
  @Input() chartData: any[] = [];
  // options
  showXAxis: boolean = true;
  showYAxis: boolean = true;
  gradient: boolean = false;
  showLegend: boolean = true;
  showXAxisLabel: boolean = true;
  yAxisLabel: string = 'Risk';
  showYAxisLabel: boolean = true;
  xAxisLabel: string = 'Area';
  legendTitle: string = 'Risk';
  barChartcustomColors = 
  [
    { name: "CombinedRisk", value: '#ff0000' },
    { name: "IgnitionRisk", value: '#008000' },
    { name: "SpreadRisk", value: '#c9c934' },
  ]
  view: any[] = [700, 300];
  initMulti :any = [];
  constructor() {
      let data =  this.multi;
     Object.assign(this, { data });
   
     
   }

   ngOnInit(): void {
     this.multi = this.chartData;
     this.initMulti = JSON.parse(JSON.stringify(this.chartData));
   }

   ngOnChanges(changes: SimpleChanges) {
    if(changes['chartData'].currentValue.length > 0){
      this.multi = changes['chartData'].currentValue
    }
   }


   onSelect(event:any): void {
    if (this.isLegend(event)) {  
        if (this.isDataShown(event)) {
          const tempData = JSON.parse(JSON.stringify(this.multi));
         
          
          tempData.forEach((area:any) => {
            area.series.forEach((risk:any) => {
              if (risk.name === event) {
                risk.value = 0;
              }
            });
          });
          this.multi = tempData;
        } else {
          this.initMulti.forEach((area:any) => {
            area.series.forEach((risk:any) => {           
              if (risk.name == event && risk.value != 0){ 
                this.setChartDataBackToInitData(area.name, risk.name, risk.value)
              }
            });
          });
        }     
      } else {
        // this.selection.emit(event);
      }
  }

  isLegend = (event:any) => typeof event === 'string';

  isDataShown = (event:any) => {
    const selectedBar = this.multi.find((model:any) => {
      return model.series.find((singleModel:any) => {
        return singleModel.name === event && singleModel.value !== 0;
      });
    });
    
    return typeof selectedBar !== 'undefined';
  }

  setChartDataBackToInitData = (area:any, risk:any, riskDefValue:any) => {
    const tempData = JSON.parse(JSON.stringify(this.multi));
    tempData.find((_area:any) => _area.name === area).series.find((_risk:any) => _risk.name === risk).value = riskDefValue;
    this.multi = tempData;
  }

  onActivate(data:any): void {
    // console.log('Activate', JSON.parse(JSON.stringify(data)));
  }

  onDeactivate(data:any): void {
    // console.log('Deactivate', JSON.parse(JSON.stringify(data)));
  }
}

