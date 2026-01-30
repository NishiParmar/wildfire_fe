import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../shared/layout/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/layout/header/header.component';
import { FooterComponent } from '../../../shared/layout/footer/footer.component';
import { CommonService } from '../../../service/common/common.service';
import { Inject,PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../service/auth/auth.service';
@Component({
  selector: 'app-layout',
  standalone: true,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [RouterModule, SidebarComponent, HeaderComponent, FooterComponent],
})
export class LayoutComponent implements OnInit{
  isloggedIn:any;
  private isBrowser: boolean;
  constructor(
    private commonService : CommonService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private authService: AuthService
  ){
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.commonService.getConfig.subscribe(config => {
      if(config){
        this.isloggedIn = config;
      }else if(this.authService.checkToken() && this.isBrowser){
        this.isloggedIn = this.authService.checkToken();
      }else{
        this.isloggedIn=false;
      }
    })
  }

}

