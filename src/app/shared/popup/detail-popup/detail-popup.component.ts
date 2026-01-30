import { CommonModule, DatePipe } from '@angular/common';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  inject,
  Inject,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { CommonProvider } from '../../../common/common';
import { environment } from '../../../../environments/environment';
import { Apiurl } from '../../../common/route';
import { API_STATUS } from '../../../configuration/api-status';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { duration } from '../../../configuration/common-config';
@Component({
  selector: 'app-detail-popup',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    DatePipe,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatIconModule,
    MatToolbarModule,
  ],
  templateUrl: './detail-popup.component.html',
  styleUrl: './detail-popup.component.scss',
})
export class DetailPopupComponent implements OnInit, AfterViewInit {
  fileData: any = [];
  @Input() columns: any[] = [];
  @Input() totalItems: number = 0;
  dataSource: MatTableDataSource<any>;
  @Output() paramsChange = new EventEmitter<any>();
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;
  private searchSubject = new Subject<string>();
  private _snackBar = inject(MatSnackBar);
  displayedColumns: any = [];
  detailsColumn: any = [];
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public _matDialog: MatDialog,
    public matDialogRef: MatDialogRef<DetailPopupComponent>,
    private commonProvider: CommonProvider
  ) {
    this.dataSource = new MatTableDataSource<any>([]);
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((searchTerm: any) => {
        this.emitParams({ search: searchTerm, page: 1 });
      });
  }

  ngOnInit(): void {
    if (this.data.Type == 'Area Coordinates') {
      this.displayedColumns = [
        'AreaName',
        'date',
        'ConfidenceCombinedRisk',
        'CombinedRisk',
        'IgnitionRisk',
        'SpreadRisk',
        'CenterLatitude',
        'CenterLongitude',
        'DataSource',
        'ReliabilityIndex',
      ];
      this.detailsColumn = [
        { name: 'AreaName', value: 'Area Name' },
        { name: 'CenterLatitude', value: 'Center Latitude' },
        { name: 'CenterLongitude', value: 'Center Longitude' },
        { name: 'CombinedRisk', value: 'Combined Risk' },
        { name: 'ConfidenceCombinedRisk', value: 'Confidence Combined Risk' },
        { name: 'DataSource', value: 'DataSource' },
        { name: 'IgnitionRisk', value: 'Ignition Risk' },
        { name: 'SpreadRisk', value: 'Spread Risk' },
        { name: 'ReliabilityIndex', value: 'Reliability Index' },
        { name: 'date', value: 'Date' },
      ];
    } else {
      this.displayedColumns = [
        'AreaName',
        'Date',
        'CombinedRisk',
        'ConfidenceCombinedRisk',
        'EviRisk',
        'FwiRisk',
        'IgnitionRisk',
        // 'ModisNdviRisk'
        'NdmiRisk',
        'NdviRisk',
        'PopulationRisk',
        'PrecipRisk',
        'SpreadRisk',
        'TempRisk',
        'TwiRisk',
        'VegSusceptibilityRisk',
        'CloudCover',
        'DataSource',
        'ReliabilityIndex',
        'Sds',
        'Srw',
        'Tcs',
        'UsefulBandsCount',
        'CsUsedProperty',
        'Cs',
      ];
      this.detailsColumn = [
        { name: 'AreaName', value: 'Area Name' },
        { name: 'Date', value: 'Date' },
        { name: 'CloudCover', value: 'Cloud Cover' },
        { name: 'CombinedRisk', value: 'Combined Risk' },
        { name: 'ConfidenceCombinedRisk', value: 'Confidence Combined Risk' },
        { name: 'DataSource', value: 'DataSource' },
        { name: 'EviRisk', value: 'Evi Risk' },
        { name: 'FwiRisk', value: 'Fwi Risk' },
        { name: 'IgnitionRisk', value: 'Ignition Risk' },
        // {name: 'ModisNdviRisk', value : 'ModisNdvi Risk'},
        { name: 'NdmiRisk', value: 'Ndmi Risk' },
        { name: 'NdviRisk', value: 'Ndvi Risk' },
        { name: 'PopulationRisk', value: 'Population Risk' },
        { name: 'PrecipRisk', value: 'Precip Risk' },
        { name: 'SpreadRisk', value: 'Spread Risk' },
        { name: 'TempRisk', value: 'Temp Risk' },
        { name: 'TwiRisk', value: 'Twi Risk' },
        { name: 'VegSusceptibilityRisk', value: 'VegSusceptibility Risk' },
        { name: 'ReliabilityIndex', value: 'Reliability Index' },
        { name: 'Sds', value: 'Sds' },
        { name: 'Srw', value: 'Srw' },
        { name: 'Tcs', value: 'Tcs' },
        { name: 'UsefulBandsCount', value: 'Useful Bands Count' },
        { name: 'CsUsedProperty', value: 'CsUsed Property' },
        { name: 'Cs', value: 'Cs' },
      ];
    }
    this.getFileDetails();
  }

  getFileDetails() {
    this.commonProvider
      .GetMethod(environment.API_URL + Apiurl.getFileDetails + this.data.id)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.dataSource.data = response.data.data;
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while fetching details!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getColumnName(key: string): string {
    const column = this.detailsColumn.find((col: any) => col.name === key);
    return column ? column.value : key;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onSortChange(event: Sort) {
    const sortBy = event.active;
    const sortOrder = event.direction.toUpperCase() || 'ASC'; // Default to ASC
    this.emitParams({ sortBy, sortOrder });
  }

  onPageChange(event: PageEvent) {
    this.emitParams({ page: event.pageIndex + 1, limit: event.pageSize });
  }

  private emitParams(params: any) {
    this.paramsChange.emit(params);
  }
}
