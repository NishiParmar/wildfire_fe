import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-heatmap-chart',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './heatmap-chart.component.html',
  styleUrl: './heatmap-chart.component.scss'
})
export class HeatmapChartComponent implements OnInit , OnChanges {
  fff = [
    {
      day_of_week: '0',
      hour_timeslot: '0',
      count: '4',
    },
    {
      day_of_week: '0',
      hour_timeslot: '2',
      count: '2',
    },
    {
      day_of_week: '0',
      hour_timeslot: '6',
      count: '2',
    },
    {
      day_of_week: '0',
      hour_timeslot: '9',
      count: '3',
    },
    {
      day_of_week: '0',
      hour_timeslot: '10',
      count: '2',
    },
    {
      day_of_week: '0',
      hour_timeslot: '11',
      count: '11',
    },
    {
      day_of_week: '0',
      hour_timeslot: '12',
      count: '15',
    },
    {
      day_of_week: '0',
      hour_timeslot: '13',
      count: '75',
    },
    {
      day_of_week: '0',
      hour_timeslot: '14',
      count: '68',
    },
    {
      day_of_week: '0',
      hour_timeslot: '15',
      count: '40',
    },
    {
      day_of_week: '0',
      hour_timeslot: '16',
      count: '51',
    },
    {
      day_of_week: '0',
      hour_timeslot: '17',
      count: '31',
    },
    {
      day_of_week: '0',
      hour_timeslot: '18',
      count: '19',
    },
    {
      day_of_week: '0',
      hour_timeslot: '19',
      count: '24',
    },
    {
      day_of_week: '0',
      hour_timeslot: '20',
      count: '19',
    },
    {
      day_of_week: '0',
      hour_timeslot: '21',
      count: '24',
    },
    {
      day_of_week: '0',
      hour_timeslot: '22',
      count: '11',
    },
    {
      day_of_week: '0',
      hour_timeslot: '23',
      count: '10',
    },
    {
      day_of_week: '1',
      hour_timeslot: '0',
      count: '7',
    },
    {
      day_of_week: '1',
      hour_timeslot: '1',
      count: '5',
    },
    {
      day_of_week: '1',
      hour_timeslot: '2',
      count: '3',
    },
    {
      day_of_week: '1',
      hour_timeslot: '3',
      count: '2',
    },
    {
      day_of_week: '1',
      hour_timeslot: '5',
      count: '1',
    },
    {
      day_of_week: '1',
      hour_timeslot: '10',
      count: '8',
    },
    {
      day_of_week: '1',
      hour_timeslot: '11',
      count: '10',
    },
    {
      day_of_week: '1',
      hour_timeslot: '12',
      count: '22',
    },
    {
      day_of_week: '1',
      hour_timeslot: '13',
      count: '23',
    },
    {
      day_of_week: '1',
      hour_timeslot: '14',
      count: '17',
    },
    {
      day_of_week: '1',
      hour_timeslot: '15',
      count: '26',
    },
    {
      day_of_week: '1',
      hour_timeslot: '16',
      count: '41',
    },
    {
      day_of_week: '1',
      hour_timeslot: '17',
      count: '22',
    },
    {
      day_of_week: '1',
      hour_timeslot: '18',
      count: '170',
    },
    {
      day_of_week: '1',
      hour_timeslot: '19',
      count: '110',
    },
    {
      day_of_week: '1',
      hour_timeslot: '20',
      count: '58',
    },
    {
      day_of_week: '1',
      hour_timeslot: '21',
      count: '22',
    },
    {
      day_of_week: '1',
      hour_timeslot: '22',
      count: '30',
    },
    {
      day_of_week: '1',
      hour_timeslot: '23',
      count: '24',
    },
    {
      day_of_week: '2',
      hour_timeslot: '0',
      count: '30',
    },
    {
      day_of_week: '2',
      hour_timeslot: '1',
      count: '8',
    },
    {
      day_of_week: '2',
      hour_timeslot: '2',
      count: '6',
    },
    {
      day_of_week: '2',
      hour_timeslot: '3',
      count: '1',
    },
    {
      day_of_week: '2',
      hour_timeslot: '4',
      count: '1',
    },
    {
      day_of_week: '2',
      hour_timeslot: '9',
      count: '2',
    },
    {
      day_of_week: '2',
      hour_timeslot: '10',
      count: '15',
    },
    {
      day_of_week: '2',
      hour_timeslot: '11',
      count: '230',
    },
    {
      day_of_week: '2',
      hour_timeslot: '12',
      count: '411',
    },
    {
      day_of_week: '2',
      hour_timeslot: '13',
      count: '542',
    },
    {
      day_of_week: '2',
      hour_timeslot: '14',
      count: '511',
    },
    {
      day_of_week: '2',
      hour_timeslot: '15',
      count: '67',
    },
    {
      day_of_week: '2',
      hour_timeslot: '16',
      count: '61',
    },
    {
      day_of_week: '2',
      hour_timeslot: '17',
      count: '39',
    },
    {
      day_of_week: '2',
      hour_timeslot: '18',
      count: '40',
    },
    {
      day_of_week: '2',
      hour_timeslot: '19',
      count: '40',
    },
    {
      day_of_week: '2',
      hour_timeslot: '20',
      count: '34',
    },
    {
      day_of_week: '2',
      hour_timeslot: '21',
      count: '50',
    },
    {
      day_of_week: '2',
      hour_timeslot: '22',
      count: '163',
    },
    {
      day_of_week: '2',
      hour_timeslot: '23',
      count: '306',
    },
    {
      day_of_week: '3',
      hour_timeslot: '0',
      count: '221',
    },
    {
      day_of_week: '3',
      hour_timeslot: '1',
      count: '13',
    },
    {
      day_of_week: '3',
      hour_timeslot: '2',
      count: '5',
    },
    {
      day_of_week: '3',
      hour_timeslot: '3',
      count: '18',
    },
    {
      day_of_week: '3',
      hour_timeslot: '4',
      count: '5',
    },
    {
      day_of_week: '3',
      hour_timeslot: '5',
      count: '1',
    },
    {
      day_of_week: '3',
      hour_timeslot: '8',
      count: '1',
    },
    {
      day_of_week: '3',
      hour_timeslot: '9',
      count: '4',
    },
    {
      day_of_week: '3',
      hour_timeslot: '10',
      count: '14',
    },
    {
      day_of_week: '3',
      hour_timeslot: '11',
      count: '13',
    },
    {
      day_of_week: '3',
      hour_timeslot: '12',
      count: '47',
    },
    {
      day_of_week: '3',
      hour_timeslot: '13',
      count: '40',
    },
    {
      day_of_week: '3',
      hour_timeslot: '14',
      count: '43',
    },
    {
      day_of_week: '3',
      hour_timeslot: '15',
      count: '52',
    },
    {
      day_of_week: '3',
      hour_timeslot: '16',
      count: '52',
    },
    {
      day_of_week: '3',
      hour_timeslot: '17',
      count: '48',
    },
    {
      day_of_week: '3',
      hour_timeslot: '18',
      count: '41',
    },
    {
      day_of_week: '3',
      hour_timeslot: '19',
      count: '161',
    },
    {
      day_of_week: '3',
      hour_timeslot: '20',
      count: '15',
    },
    {
      day_of_week: '3',
      hour_timeslot: '21',
      count: '23',
    },
    {
      day_of_week: '3',
      hour_timeslot: '22',
      count: '41',
    },
    {
      day_of_week: '3',
      hour_timeslot: '23',
      count: '45',
    },
    {
      day_of_week: '4',
      hour_timeslot: '0',
      count: '18',
    },
    {
      day_of_week: '4',
      hour_timeslot: '1',
      count: '31',
    },
    {
      day_of_week: '4',
      hour_timeslot: '2',
      count: '5',
    },
    {
      day_of_week: '4',
      hour_timeslot: '3',
      count: '3',
    },
    {
      day_of_week: '4',
      hour_timeslot: '4',
      count: '1',
    },
    {
      day_of_week: '4',
      hour_timeslot: '8',
      count: '1',
    },
    {
      day_of_week: '4',
      hour_timeslot: '9',
      count: '1',
    },
    {
      day_of_week: '4',
      hour_timeslot: '10',
      count: '13',
    },
    {
      day_of_week: '4',
      hour_timeslot: '11',
      count: '243',
    },
    {
      day_of_week: '4',
      hour_timeslot: '12',
      count: '323',
    },
    {
      day_of_week: '4',
      hour_timeslot: '13',
      count: '572',
    },
    {
      day_of_week: '4',
      hour_timeslot: '14',
      count: '428',
    },
    {
      day_of_week: '4',
      hour_timeslot: '15',
      count: '74',
    },
    {
      day_of_week: '4',
      hour_timeslot: '16',
      count: '158',
    },
    {
      day_of_week: '4',
      hour_timeslot: '17',
      count: '35',
    },
    {
      day_of_week: '4',
      hour_timeslot: '18',
      count: '66',
    },
    {
      day_of_week: '4',
      hour_timeslot: '19',
      count: '326',
    },
    {
      day_of_week: '4',
      hour_timeslot: '20',
      count: '52',
    },
    {
      day_of_week: '4',
      hour_timeslot: '21',
      count: '69',
    },
    {
      day_of_week: '4',
      hour_timeslot: '22',
      count: '91',
    },
    {
      day_of_week: '4',
      hour_timeslot: '23',
      count: '241',
    },
    {
      day_of_week: '5',
      hour_timeslot: '0',
      count: '245',
    },
    {
      day_of_week: '5',
      hour_timeslot: '1',
      count: '18',
    },
    {
      day_of_week: '5',
      hour_timeslot: '2',
      count: '7',
    },
    {
      day_of_week: '5',
      hour_timeslot: '3',
      count: '2',
    },
    {
      day_of_week: '5',
      hour_timeslot: '4',
      count: '1',
    },
    {
      day_of_week: '5',
      hour_timeslot: '6',
      count: '1',
    },
    {
      day_of_week: '5',
      hour_timeslot: '9',
      count: '3',
    },
    {
      day_of_week: '5',
      hour_timeslot: '10',
      count: '9',
    },
    {
      day_of_week: '5',
      hour_timeslot: '11',
      count: '15',
    },
    {
      day_of_week: '5',
      hour_timeslot: '12',
      count: '32',
    },
    {
      day_of_week: '5',
      hour_timeslot: '13',
      count: '32',
    },
    {
      day_of_week: '5',
      hour_timeslot: '14',
      count: '43',
    },
    {
      day_of_week: '5',
      hour_timeslot: '15',
      count: '51',
    },
    {
      day_of_week: '5',
      hour_timeslot: '16',
      count: '47',
    },
    {
      day_of_week: '5',
      hour_timeslot: '17',
      count: '31',
    },
    {
      day_of_week: '5',
      hour_timeslot: '18',
      count: '49',
    },
    {
      day_of_week: '5',
      hour_timeslot: '19',
      count: '24',
    },
    {
      day_of_week: '5',
      hour_timeslot: '20',
      count: '26',
    },
    {
      day_of_week: '5',
      hour_timeslot: '21',
      count: '25',
    },
    {
      day_of_week: '5',
      hour_timeslot: '22',
      count: '10',
    },
    {
      day_of_week: '5',
      hour_timeslot: '23',
      count: '14',
    },
    {
      day_of_week: '6',
      hour_timeslot: '0',
      count: '7',
    },
    {
      day_of_week: '6',
      hour_timeslot: '1',
      count: '1',
    },
    {
      day_of_week: '6',
      hour_timeslot: '2',
      count: '4',
    },
    {
      day_of_week: '6',
      hour_timeslot: '4',
      count: '1',
    },
    {
      day_of_week: '6',
      hour_timeslot: '6',
      count: '1',
    },
    {
      day_of_week: '6',
      hour_timeslot: '10',
      count: '3',
    },
    {
      day_of_week: '6',
      hour_timeslot: '11',
      count: '18',
    },
    {
      day_of_week: '6',
      hour_timeslot: '12',
      count: '52',
    },
    {
      day_of_week: '6',
      hour_timeslot: '13',
      count: '218',
    },
    {
      day_of_week: '6',
      hour_timeslot: '14',
      count: '372',
    },
    {
      day_of_week: '6',
      hour_timeslot: '15',
      count: '55',
    },
    {
      day_of_week: '6',
      hour_timeslot: '16',
      count: '41',
    },
    {
      day_of_week: '6',
      hour_timeslot: '17',
      count: '31',
    },
    {
      day_of_week: '6',
      hour_timeslot: '18',
      count: '18',
    },
    {
      day_of_week: '6',
      hour_timeslot: '19',
      count: '23',
    },
    {
      day_of_week: '6',
      hour_timeslot: '20',
      count: '32',
    },
    {
      day_of_week: '6',
      hour_timeslot: '21',
      count: '31',
    },
    {
      day_of_week: '6',
      hour_timeslot: '22',
      count: '8',
    },
    {
      day_of_week: '6',
      hour_timeslot: '23',
      count: '11',
    },
  ];
  multi = [
    {
      name: '00:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '01:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '02:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '03:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '04:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '05:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '06:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '05:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '06:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '07:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '08:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '09:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '10:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '11:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '12:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '13:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '14:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '15:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '16:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '17:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '18:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '19:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '20:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '21:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '22:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
    {
      name: '23:00',
      series: [
        {
          name: 'Sunday',
          value: 0,
        },
        {
          name: 'Monday',
          value: 0,
        },
        {
          name: 'Tuesday',
          value: 0,
        },
        {
          name: 'Wednesday',
          value: 0,
        },
        {
          name: 'Thursday',
          value: 0,
        },
        {
          name: 'Friday',
          value: 0,
        },
        {
          name: 'Saturday',
          value: 0,
        },
      ],
    },
  ];

  @Input() chartData: any[] = [];
  
  view: any[] = [1024, 400];

  // options
  legend: boolean = true;
  showLabels: boolean = true;
  animations: boolean = true;
  xAxis: boolean = true;
  yAxis: boolean = true;
  showYAxisLabel: boolean = true;
  showXAxisLabel: boolean = true;
  xAxisLabel: string = 'TimeSlots UTC';
  yAxisLabel: string = 'Day of Week';

 
  colorScheme = {
    domain: [
      '#fff33b',
      '#fdc70c',
      '#f3903f',
      '#ed683c',
      '#e93e3a',
    ],
  };

  constructor(){
    let data = this.multi
    Object.assign(this, { data });
  }

  ngOnInit(): void {
    this.multi = this.chartData;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['chartData'].currentValue.length > 0){
      this.multi = changes['chartData'].currentValue
    }
  }

  
  onSelect(data:any): void {
    // console.log('Item clicked', JSON.parse(JSON.stringify(data)));
  }

  onActivate(data:any): void {
    // console.log('Activate', JSON.parse(JSON.stringify(data)));
  }

  onDeactivate(data:any): void {
    // console.log('Deactivate', JSON.parse(JSON.stringify(data)));
  }
}

