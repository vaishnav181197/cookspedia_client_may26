import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Recipes } from './recipes/recipes';
import { Users } from './users/users';
import { Feedback } from './feedback/feedback';
import { Downloads } from './downloads/downloads';
import { Sidebar } from './sidebar/sidebar';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Router, RouterLink } from '@angular/router';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatCardModule} from '@angular/material/card';
import {provideNativeDateAdapter} from '@angular/material/core';
import { provideHighcharts } from 'highcharts-angular';
import { HighchartsChartComponent, ChartConstructorType } from 'highcharts-angular';



@NgModule({
  declarations: [
    Dashboard,
    Recipes,
    Users,
    Feedback,
    Downloads,
    Sidebar,
    ManageRecipe
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    RouterLink,
    SearchPipe,
    FormsModule,
    MatCardModule,
    MatDatepickerModule,
    HighchartsChartComponent
  ],
  providers:[provideNativeDateAdapter()]
})
export class AdminModule { }
