import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { StudentsService } from '../../shared/services/students.service';

@Component({
  selector: 'app-gender',
  templateUrl: './gender.component.html',
  styleUrl: './gender.component.scss',
})
export class GenderComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private studentsService: StudentsService) {}

  ngAfterViewInit(): void {
    this.studentsService.getStudents().subscribe((students) => {
      const males = students.filter((s) => s.gender === 'M').length;
      const females = students.filter((s) => s.gender === 'F').length;
      this.renderChart(males, females);
    });
  }

  private renderChart(males: number, females: number): void {
    new Chart(this.chartCanvas.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Masculino', 'Femenino'],
        datasets: [
          {
            label: 'Alumnos',
            data: [males, females],
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
      },
    });
  }
}
