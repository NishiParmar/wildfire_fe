import {
  AfterViewInit,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  Output,
  EventEmitter,
  inject,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule, DatePipe } from '@angular/common';
import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import {MatDialog} from '@angular/material/dialog';
import { DetailPopupComponent } from '../../popup/detail-popup/detail-popup.component';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    DatePipe,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
})
export class DataTableComponent implements OnChanges, AfterViewInit {
  displayedColumns: string[] = [];
  @Input() tableData: any[] = [];
  @Input() columns: any[] = [];
  @Input() paginationLength: number = 0;
  dataSource: MatTableDataSource<any>;
  @Output() paramsChange = new EventEmitter<any>();
  @Output() deleteFile = new EventEmitter<any>();
  @ViewChild(MatSort, { static: true }) sort!: MatSort;
  totalCount = 0;
  private searchSubject = new Subject<string>();
  readonly dialog = inject(MatDialog);
  constructor() {
    this.dataSource = new MatTableDataSource<any>([]);
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((searchTerm) => {
        this.emitParams({ search: searchTerm, page: 1 });
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['paginationLength'] && changes['paginationLength'].currentValue) {
      this.totalCount = changes['paginationLength'].currentValue;
    }

    if (changes['tableData'] && changes['tableData'].currentValue) {
      this.dataSource.data = changes['tableData'].currentValue;
    }else{
      this.dataSource.data =[]
    }
    if (changes['columns'] && changes['columns'].currentValue) {
      this.columns = changes['columns'].currentValue;
      this.displayedColumns = this.columns.map((col: any) => col.name);
    }
  }

  ngAfterViewInit() {
    // this.dataSource.paginator = this.CommonPaginator;
    this.dataSource.sort = this.sort;
  }

  getColumnName(key: string): string {
    const column = this.columns.find((col: any) => col.name === key);
    return column ? column.value : key;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.searchSubject.next(filterValue.trim().toLowerCase());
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

  displayDetails(event:any){
    const dialogRef = this.dialog.open(DetailPopupComponent, {
      width:'1300px',
      data: event,
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== undefined) {
       
      }
    });
  }

  removeFile(details:any){
    this.deleteFile.emit(details);
  }
}
