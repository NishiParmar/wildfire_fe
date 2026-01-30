import { Component, inject, OnInit } from '@angular/core';
import { CommonProvider } from '../../common/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Apiurl } from '../../common/route';
import { API_STATUS } from '../../configuration/api-status';
import { environment } from '../../../environments/environment';
import { DataTableComponent } from '../../shared/table/data-table/data-table.component';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { MatTooltipModule } from '@angular/material/tooltip';
import { duration } from '../../configuration/common-config';

@Component({
  selector: 'app-per-factor-analysis',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    DataTableComponent,
    MatSelectModule,
    MatIconModule,
    MatInputModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatTooltipModule,
  ],
  templateUrl: './per-factor-analysis.component.html',
  styleUrl: './per-factor-analysis.component.scss',
})
export class PerFactorAnalysisComponent implements OnInit {
  tableData: any = [];
  displayedColumns = [
    { name: 'AreaName', value: 'Area Name' },
    { name: 'Date', value: 'Date' },
    { name: 'EviRisk', value: 'Evi Risk' },
    { name: 'FwiRisk', value: 'Fwi Risk' },
    // {name: 'IgnitionRisk', value : 'Ignition Risk'},
    // {name: 'ModisNdviRisk', value : 'ModisNdvi Risk'},
    { name: 'NdmiRisk', value: 'Ndmi Risk' },
    { name: 'NdviRisk', value: 'Ndvi Risk' },
    { name: 'PopulationRisk', value: 'Population Risk' },
    { name: 'PrecipRisk', value: 'Precip Risk' },
    // {name: 'SpreadRisk', value : 'Spread Risk'},
    { name: 'TempRisk', value: 'Temp Risk' },
    { name: 'TwiRisk', value: 'Twi Risk' },
    { name: 'VegSusceptibilityRisk', value: 'VegSusceptibility Risk' },
    { name: 'CloudCover', value: 'Cloud Cover' },
    // {name: 'CombinedRisk', value : 'Combined Risk'},
    // {name: 'ConfidenceCombinedRisk', value : 'Confidence Combined Risk'},
    { name: 'DataSource', value: 'DataSource' },
    { name: 'ReliabilityIndex', value: 'Reliability Index' },
    { name: 'Sds', value: 'Sds' },
    { name: 'Srw', value: 'Srw' },
    { name: 'Tcs', value: 'Tcs' },
    { name: 'UsefulBandsCount', value: 'Useful Bands Count' },
    { name: 'CsUsedProperty', value: 'CsUsed Property' },
    { name: 'Cs', value: 'Cs' },
  ];
  totalItems = 0;
  private _snackBar = inject(MatSnackBar);
  dateList: any = [];
  areaList: any = [];
  filterForm: FormGroup;
  queryParams: any = {
    page: 1,
    limit: 10,
    sortBy: '',
    sortDirection: 'DESC',
    search: '',
  };
  constructor(private commonProvider: CommonProvider, private fb: FormBuilder) {
    this.formInit();
    this.getAreaList();
    this.getDateList();
  }

  // function for init the form
  formInit() {
    this.filterForm = this.fb.group({
      area: [''],
      date: [],
    });
  }

  // function for clear the filetrs
  clearFilter() {
    this.filterForm.reset();
    this.getTableData();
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

  ngOnInit(): void {
    this.getTableData();
  }

  // function for getting the table data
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
      .PostMethod(environment.API_URL + Apiurl.getFactorAnalysisData, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.totalItems = response.totalCount;
          this.tableData = response.data;
        }
      })
      .catch((err) => {
        this._snackBar.open(
          'There is issue while fetching Analysis Data!',
          '',
          { duration: duration.snackbar_duration }
        );
      });
  }

  // function for changing event of table(pagination , sorting , seraching)
  onParamsChange(params: any) {
    this.queryParams = { ...this.queryParams, ...params };
    this.getTableData();
  }
}
