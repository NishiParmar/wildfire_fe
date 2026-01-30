import { Component, inject } from '@angular/core';
import { AuthService } from '../../../service/auth/auth.service';
import { CommonService } from '../../../service/common/common.service';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CommonProvider } from '../../../common/common';
import { environment } from '../../../../environments/environment';
import { Apiurl } from '../../../common/route';
import { API_STATUS } from '../../../configuration/api-status';
import { MatSnackBar } from '@angular/material/snack-bar';
import { duration } from '../../../configuration/common-config';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatMenuModule, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isToggle = false;
  isActive = '';
  firstname: string;
  lastname: string;
  private _snackBar = inject(MatSnackBar);

  constructor(
    private authService: AuthService,
    private commonService: CommonService,
    private commonProvider: CommonProvider
  ) {
    this.loadUserInfo();
  }

  loadUserInfo() {
    const username = localStorage.getItem('username');
    if (username) {
      const nameParts = username.split(' ');
      this.firstname = nameParts[0];
      this.lastname = nameParts[1] || '';
    } else {
      this.firstname = 'Jane';
      this.lastname = 'Doe';
    }
  }
  Logout() {
    this.commonProvider
      .PostMethod(environment.API_URL + Apiurl.logout, '')
      .then((response: any) => {
        if (response.status == API_STATUS.success) {
          this.authService.clearStorage();
          this.commonService.setConfig(false);
          this.authService.redirectLogin();
        }
      })
      .catch((err) => {
        this._snackBar.open('There is issue while logging out!', '', {
          duration: duration.snackbar_duration,
        });
      });
  }
}
