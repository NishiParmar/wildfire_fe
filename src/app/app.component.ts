import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './main/main-layout/layout/layout.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,LayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'wildfire-riskassessment';
}
