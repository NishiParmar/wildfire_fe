import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
@Component({
  selector: 'app-confirmation-popup',
  standalone: true,
  imports: [],
  templateUrl: './confirmation-popup.component.html',
  styleUrl: './confirmation-popup.component.scss'
})
export class ConfirmationPopupComponent implements OnInit {
  title: string;
  subTitle: string;
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ConfirmationPopupComponent>){}

  ngOnInit(): void {
    
  }

  okClick() {
    this.dialogRef.close("Ok")
  }
  noClick() {
    this.dialogRef.close("No")
  }
}
