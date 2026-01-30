import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from '../../../service/common/common.service';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonProvider } from '../../../common/common';
import { environment } from '../../../../environments/environment';
import { Apiurl } from '../../../common/route';
import { API_STATUS } from '../../../configuration/api-status';
import { MatSnackBar } from '@angular/material/snack-bar';
import { duration } from '../../../configuration/common-config';
@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
  ],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss',
})
export class SignInComponent implements OnInit {
  loginForm: FormGroup;
  private _snackBar = inject(MatSnackBar);
  constructor(
    private router: Router,
    private commonService: CommonService,
    private fb: FormBuilder,
    private commonProvider: CommonProvider
  ) {}

  ngOnInit(): void {
    this.formInit();
  }

  // function for init the form
  formInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  // function for login
  Login() {
    let obj = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password,
    };

    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.login, obj)
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          localStorage.setItem('access_token', response.data.token);
          localStorage.setItem('username', response.data.username);
          this.commonService.setConfig(true);
          this.router.navigate(['/dashboard']);
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while login!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }
}
