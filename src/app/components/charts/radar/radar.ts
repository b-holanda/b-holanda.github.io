import { Component, Input, signal, SimpleChanges } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

export interface RadarConfiguration {
  title: string
  data: Array<number>
  labels: Array<string>
  backgroundColor: string
  borderColor: string
}

@Component({
  selector: 'app-radar',
  imports: [BaseChartDirective],
  templateUrl: './radar.html',
  styleUrl: './radar.scss',
})
export class Radar {
  @Input({ required: true }) configuration: RadarConfiguration = {
    title: '',
    backgroundColor: '',
    borderColor: '',
    data: [],
    labels: [],
  }

  radarChartOptions = signal<ChartOptions>({
    responsive: true,
    scales: {
      r: {
        grid: {
          color: '#989898',
        },
        angleLines: {
          display: true,
          color: '#989898',
        },
        pointLabels: {
          color: 'white',
          font: {
            size: 14,
          },
        },
        ticks: {
          display: false,
        },
        suggestedMin: 0,
        suggestedMax: 100,
      }
    },
    plugins: {
      title: {
        display: true,
        text: this.configuration.title,
        color: 'rgb(255,255,255)',
        fullSize: true,
        font:{
          size: 22
        }
      },
      legend: {
        display: false
      },
    },
    elements: {
      arc: {
        borderColor: 'rgb(255,255,255)',
      },
      line: {
        borderWidth: 3,
        borderColor: 'rgb(255,255,255)',
      }
    }
  })
  radarChartData = signal<ChartData>({
    labels: this.configuration.labels,
    datasets: [
      {
        label: '',
        data: this.configuration.data,
        fill: true,
        backgroundColor: this.configuration.backgroundColor,
        borderColor: this.configuration.borderColor,
      }
    ]
  })

  ngOnChanges(changes: SimpleChanges) {
    const configurationInput = changes['configuration']

    if (configurationInput.isFirstChange()) {
      const configurationValue = configurationInput.currentValue

      this.radarChartOptions.update(options => {
        if (options.plugins && options.plugins.title) {
          options.plugins.title.text = configurationValue.title
        }

        return options
      })
      this.radarChartData.update(data => {
        if (data.labels) {
          data.labels = configurationValue.labels
        }

        data.datasets[0].data = configurationValue.data
        data.datasets[0].backgroundColor = configurationValue.backgroundColor
        data.datasets[0].borderColor = configurationValue.borderColor

        return data
      })
    }
  }
}
