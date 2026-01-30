import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { duration } from '../../../configuration/common-config';
@Component({
  selector: 'app-upload-file',
  standalone: true,
  imports: [NgxDropzoneModule,MatSnackBarModule],
  templateUrl: './upload-file.component.html',
  styleUrl: './upload-file.component.scss'
})
export class UploadFileComponent implements OnChanges {
  private _snackBar = inject(MatSnackBar);
  files: File[] = [];
  @Output() CSVdata = new EventEmitter<any>();
  @Input()isUpload: any;
  constructor(){
  }

  ngOnChanges(changes: SimpleChanges){
    if(changes['isUpload'].currentValue){
      this.files = [];
    }
    
  }

  onSelect(event:any) {
   if(event.addedFiles.length > 1){
      this._snackBar.open('Please select only single file at a time!','', {duration:duration.snackbar_duration })
    }else{
      this.files.push(...event.addedFiles);
    }
   
  }
  
  onRemove(event:any) {
    this.files = [];
  }


  UploadFile(){
    if(this.files.length == 0){
      this._snackBar.open('Please select file first!','', {duration:duration.snackbar_duration })
    }else{
      this.CSVdata.emit(this.files);
    }
  }


}

