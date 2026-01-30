import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { UploadFileComponent } from '../../shared/upload-csv/upload-file/upload-file.component';
import { DataTableComponent } from '../../shared/table/data-table/data-table.component';
import { CommonProvider } from '../../common/common';
import { environment } from '../../../environments/environment';
import { Apiurl } from '../../common/route';
import { API_STATUS } from '../../configuration/api-status';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { ConfirmationPopupComponent } from '../../shared/confirmation-dialog/confirmation-popup/confirmation-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { duration } from '../../configuration/common-config';
@Component({
  selector: 'app-manage-csv',
  standalone: true,
  imports: [
    UploadFileComponent,
    DataTableComponent,
    ToastrModule,
    MatSnackBarModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './manage-csv.component.html',
  styleUrl: './manage-csv.component.scss',
  providers: [CommonProvider],
})
export class ManageCsvComponent {
  private _snackBar = inject(MatSnackBar);

  displayedColumns = [
    { name: 'FileName', value: 'File Name' },
    { name: 'CreatedDate', value: 'Created Date' },
    { name: 'action', value: 'Action' },
  ];
  FileLogs: any = [];
  isUpload: boolean = false;
  totalItems: number = 0;
  queryParams: any = {
    page: 1,
    limit: 5,
    sortBy: 'CreatedDate',
    sortOrder: 'DESC',
    search: '',
  };

  constructor(
    private commonProvider: CommonProvider,
    public dialog: MatDialog,
  ) {
    this.getData();
  }

  // function for uplaod CSV file
  uploadCSV(file: any) {
    this.isUpload = false;
    var formData = new FormData();
    formData.append('file', file[0]);
    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.uploadCSV, formData)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.isUpload = true;
          this.getData();
          this._snackBar.open('File Uploaded Successfully!', '', {
            duration: duration.snackbar_duration,
          });
        }
      })
      .catch((err) => {
        this.isUpload = false;
        this._snackBar.open('There is issue while uploading!', '', {
          duration: duration.snackbar_duration,
        });
      });
      
  }

  // function for getting table data
  getData() {
    const queryString = new URLSearchParams(this.queryParams).toString();
    this.commonProvider
      .GetMethod(`${environment.API_URL}${Apiurl.getFileLog}?${queryString}`)
      .then((response: any) => {
        if (response.status === API_STATUS.success) {
          if (response.rows && Array.isArray(response.rows)) {
            this.FileLogs = response.rows;
            this.totalItems = response.totalCount;
          } else if (response.rows && Array.isArray(response.rows)) {
            this.FileLogs = response.rows;
            this.totalItems = response.totalCount;
          } else {
            this.FileLogs = [];
            this.totalItems = 0;
          }
        } else if (response.status === 'RECORD_NOT_FOUND') {
          this.FileLogs = [];
          this.totalItems = 0;
          this._snackBar.open('No data found!', '', {duration: duration.snackbar_duration});
        } else {
          this.FileLogs = [];
          this.totalItems = 0;
          this._snackBar.open("There is issue while fetching Table Data!",'', {duration:duration.snackbar_duration })
        }
      })
      .catch((err) => {
        this.FileLogs = [];
        this.totalItems = 0;
        this._snackBar.open('There is an issue while fetching data!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }

  // function for changing event of table(pagination , sorting , seraching)
  onParamsChange(params: any) {
    this.queryParams = { ...this.queryParams, ...params };
    this.getData();
  }

  // function for removing selected file
  removeFile(file :any){
    this.commonProvider.DeleteMethod(environment.API_URL + Apiurl.deleteFile + file.id)
    .then((response: any) => {
        if(response.status == API_STATUS.success){
          this._snackBar.open("Successfully remove the file",'', {duration:duration.snackbar_duration });
          this.getData();
        }
    })
    .catch(err => { 
      this._snackBar.open("There is issue while removing file!",'', {duration:duration.snackbar_duration })
    })
    
  }

  // function for confirmation of deleting the record
  confirmDelete(file :any){
    const dialogRef = this.dialog.open(ConfirmationPopupComponent, {
      height: "auto",
      width: "500px",
      disableClose: true,
      data: {
          title: "Delete Confirmation",
          subTitle:"Please Confirm that you want to Delete File ?",
          showCancel: true,
          confirm: "Delete",
      },
    });
    dialogRef.afterClosed().subscribe((result:any) => {
        if (result && result === "Ok") {
          this.removeFile(file)
        }
    })
  }
}
