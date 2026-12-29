import { Component, model } from '@angular/core';
import Highcharts from 'highcharts/esm/highcharts';



@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  selected = model<Date | null>(null);

  chartOptions: Highcharts.Options = {
    chart: {
      type: 'bar'
    },
    title: {
      text: 'Recipe Download Rate',
      align: 'left'
    },
   
    xAxis: {
      categories: [
        'Norway', 'USA', 'Netherlands', 'Italy'
      ],
      crosshair: true,
      accessibility: {
        description: 'Meal Types'
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Download Count'
      }
    },
    legend: {
      symbolRadius: 3
    },
    plotOptions: {
      column: {
        pointPadding: 0.1,
        borderWidth: 0
      }
    },
    series: [
      {
        name: 'Break Fast',
        data: [18, 12, 10, 10]
      },
      {
        name: 'Lunch',
        data: [12, 12, 7, 6]
      },
      {
        name: 'Dinner',
        data: [11, 9, 3, 14]
      }
    ]
  }


}
