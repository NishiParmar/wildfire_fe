import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { sidenav_config } from '../../../configuration/sidenav-config';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  isToggle = false
  sideNav = sidenav_config;
  selected='dashboard';
  constructor(public router : ActivatedRoute){
    this.selected = window.location.pathname;
  }
  
  ngOnInit(): void {}
  toggleSideNav(){
    this.isToggle= !this.isToggle
  }
  
  assignRoute(route:any){
    this.selected = route;
  }

  
}
