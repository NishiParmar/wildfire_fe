import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './main/dashboard/dashboard.component';
import { NgModule } from '@angular/core';
import { SignInComponent } from './main/authentication/sign-in/sign-in.component';
import { MapVisualizationComponent } from './main/map-visualization/map-visualization.component';
import { PerFactorAnalysisComponent } from './main/per-factor-analysis/per-factor-analysis.component';
import { ManageCsvComponent } from './main/manage-csv/manage-csv.component';

export const appRoutes: Routes = [
  { path: 'login', component: SignInComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'charts', component: PerFactorAnalysisComponent },
  { path: 'maps', component: MapVisualizationComponent },
  { path: 'csv-upload', component: ManageCsvComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
})

export class AppRoutingModule {}