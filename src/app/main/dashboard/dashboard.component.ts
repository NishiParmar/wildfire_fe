import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TimelineChartComponent } from '../../shared/charts/timeline-chart/timeline-chart.component';
import { BarChartComponent } from '../../shared/charts/bar-chart/bar-chart.component';
import { HeatmapChartComponent } from '../../shared/charts/heatmap-chart/heatmap-chart.component';
import { CommonProvider } from '../../common/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { environment } from '../../../environments/environment';
import { Apiurl } from '../../common/route';
import { API_STATUS } from '../../configuration/api-status';
import { DataTableComponent } from '../../shared/table/data-table/data-table.component';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { duration, risk_type } from '../../configuration/common-config';
import { MatRadioModule } from '@angular/material/radio';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    TimelineChartComponent,
    BarChartComponent,
    HeatmapChartComponent,
    MatSnackBarModule,
    DataTableComponent,
    MatIconModule,
    MatSelectModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatRadioModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  areaData: any = [];
  dateData: any = [];
  heatmapData: any = [];
  tableData: any = [];
  displayedColumns = [
    { name: 'AreaName', value: 'Area Name' },
    { name: 'CombinedRisk', value: 'Combined Risk' },
    { name: 'ConfidenceCombinedRisk', value: 'Confidence Combined Risk' },
    { name: 'IgnitionRisk', value: 'Ignition Risk' },
    { name: 'SpreadRisk', value: 'Spread Risk' },
    { name: 'ReliabilityIndex', value: 'Reliability Index' },
    { name: 'DataSource', value: 'DataSource' },
    { name: 'date', value: 'Date' },
  ];

  riskTypess = [
    { value: 'CombinedRisk', label: 'Combined Risk' },
    { value: 'ConfidenceCombinedRisk', label: 'Confidence Combined Risk' },
    { value: 'IgnitionRisk', label: 'Ignition Risk' },
    { value: 'SpreadRisk', label: 'Spread Risk' },
  ];

  totalItems = 0;
  filterForm: FormGroup;
  private _snackBar = inject(MatSnackBar);
  queryParams: any = {
    page: 1,
    limit: 10,
    sortBy: 'date',
    sortOrder: 'DESC',
    search: '',
  };
  dateList: any = [];
  areaList: any = [];
  isNoBarChart = false;
  isNoTimelineChart = false;
  isNoHeatMapChart = false;
  areaRiskData: any[];
  isNoAreaRiskChart: boolean = false;
  riskTypes = risk_type;
  constructor(
    private commonProvider: CommonProvider,
    private fb: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    this.formInit();
  }
  ngOnInit(): void {
    this.getAreaList();
    this.getDateList();
    this.getRiskDataAreaWise();
    this.getRiskDataDateWise();
    this.getHeatmapData();
    this.getTableData();
    this.getAreaRiskData();
    this.onRiskTypeChange();
  }

  // function for init the form
  formInit() {
    this.filterForm = this.fb.group({
      area: [''],
      date: [],
      risk: ['CombinedRisk'],
    });
  }

  initializeForm() {
    this.filterForm = this.fb.group({
      area: [[]],
      date: [null],
    });
  }

  // function for clear filters
  clearFilter() {
    this.filterForm.reset();
    this.getRiskDataAreaWise();
    this.getRiskDataDateWise();
    this.getHeatmapData();
    this.getTableData();
    this.getAreaRiskData();
  }

  // function for getting area list for dropdown
  getAreaList() {
    this.commonProvider
      .GetMethod(environment.API_URL + Apiurl.getAreaList)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.areaList = response.data;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Areas!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for getting date list for dropdown
  getDateList() {
    this.commonProvider
      .GetMethod(environment.API_URL + Apiurl.getDateList)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.dateList = response.data;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Dates!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for getting filter data
  getFilterData() {
    this.getRiskDataAreaWise();
    this.getRiskDataDateWise();
    this.getHeatmapData();
    this.getTableData();
    this.getAreaRiskData().then(() => {
      this.changeDetectorRef.detectChanges();
    });
  }

  // function for getting bar chart data
  getRiskDataAreaWise() {
    let dateArr: any = [];
    if (
      this.filterForm?.value?.date?.length > 0 &&
      this.filterForm?.value?.date != null
    ) {
      this.filterForm.value.date?.forEach((element: any) => {
        dateArr.push(moment(new Date(element)).format('YYYY-MM-DD'));
      });
    }
    let obj = {
      AreaNames: this.filterForm.value.area ? this.filterForm.value.area : [],
      Dates: dateArr ? dateArr : [],
    };
    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.getRiskDataByArea, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success && response.data) {
          this.areaData = response.data;
        } else {
          this.isNoBarChart = true;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Chart Data!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for getting timeline chart data 2
  getAreaRiskData() {
    const params = {
      AreaNames: this.filterForm.value.area ? this.filterForm.value.area : [],
      Dates: this.filterForm.value.date
        ? this.filterForm.value.date.map((date: Date) =>
            moment(date).format('YYYY-MM-DD')
          )
        : [],
      RiskType: this.filterForm.value.risk,
    };

    return new Promise<void>((resolve) => {
      this.commonProvider
        .PostMethod(
          environment.API_URL + Apiurl.getRiskDataByAreaAndDate,
          params
        )
        .then((response: any) => {
          if (
            response.status === API_STATUS.success &&
            response.data &&
            response.data.length > 0
          ) {
            this.areaRiskData = response.data;
            this.isNoAreaRiskChart = false;
          } else {
            this.isNoAreaRiskChart = true;
          }
          resolve();
        })
        .catch((err) => {
          this._snackBar.open(
            'There was an issue while fetching Area Risk Data!',
            '',
            {
              duration: duration.snackbar_duration,
            }
          );
          this.isNoAreaRiskChart = true;
          resolve();
        });
    });
  }

  onRiskTypeChange() {
    this.getAreaRiskData().then(() => {
      this.changeDetectorRef.detectChanges();
    });
  }

  // function for getting timeline chart data
  getRiskDataDateWise() {
    let dateArr: any = [];
    if (
      this.filterForm?.value?.date?.length > 0 &&
      this.filterForm?.value?.date != null
    ) {
      this.filterForm.value.date?.forEach((element: any) => {
        dateArr.push(moment(new Date(element)).format('YYYY-MM-DD'));
      });
    }
    let obj = {
      AreaNames: this.filterForm.value.area ? this.filterForm.value.area : [],
      Dates: dateArr ? dateArr : [],
    };
    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.getRiskDataByDate, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success && response.data) {
          this.dateData = response.data;
        } else {
          this.isNoTimelineChart = true;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Chart Data!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for getting heatmap chart data
  getHeatmapData(risk?: any) {
    let dateArr: any = [];
    if (
      this.filterForm?.value?.date?.length > 0 &&
      this.filterForm?.value?.date != null
    ) {
      this.filterForm.value.date?.forEach((element: any) => {
        dateArr.push(moment(new Date(element)).format('YYYY-MM-DD'));
      });
    }

    let obj = {
      AreaNames: this.filterForm.value.area ? this.filterForm.value.area : [],
      Dates: dateArr ? dateArr : [],
      RiskType: risk && risk.value ? risk.value : 'CombinedRisk',
    };

    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.getHeatMapData, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success && response.data) {
          this.heatmapData = response.data;
        } else {
          this.isNoHeatMapChart = true;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Chart Data!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for getting table data
  getTableData() {
    let dateArr: any = [];
    if (
      this.filterForm?.value?.date?.length > 0 &&
      this.filterForm?.value?.date != null
    ) {
      this.filterForm.value.date?.forEach((element: any) => {
        dateArr.push(moment(new Date(element)).format('YYYY-MM-DD'));
      });
    }
    let obj = {
      AreaNames: this.filterForm.value.area ? this.filterForm.value.area : [],
      Dates: dateArr ? dateArr : [],
      search: this.queryParams.search,
      page: this.queryParams.page,
      limit: this.queryParams.limit,
      sortBy: this.queryParams.sortBy,
      sortDirection: this.queryParams.sortDirection,
    };
    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.getRiskTableData, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.tableData = response.data;
          this.totalItems = response.totalCount;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching Table Data!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for changing
  onParamsChange(params: any) {
    this.queryParams = { ...this.queryParams, ...params };
    this.getTableData();
  }
}
