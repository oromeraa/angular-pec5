import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { StudentsService } from '../../shared/services/students.service';

@Component({
  selector: 'app-resume-data',
  templateUrl: './resume-data.component.html',
  styleUrl: './resume-data.component.scss',
})
export class ResumeDataComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  total = 0;
  passed = 0;
  failed = 0;

  constructor(private studentsService: StudentsService) {}

  ngAfterViewInit(): void {
    this.studentsService.getStudents().subscribe((students) => {
      this.total = students.length;
      this.passed = students.filter((s) => s.score >= 5).length;
      this.failed = this.total - this.passed;
      this.renderChart();
    });
  }

  private renderChart(): void {
    new Chart(this.chartCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Total', 'Aprobados', 'Suspendidos'],
        datasets: [
          {
            label: 'Alumnos',
            data: [this.total, this.passed, this.failed],
            borderWidth: 1,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }
}
