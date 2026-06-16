import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { StudentsService } from '../../shared/services/students.service';

@Component({
  selector: 'app-general-results',
  templateUrl: './general-results.component.html',
  styleUrl: './general-results.component.scss',
})
export class GeneralResultsComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private studentsService: StudentsService) {}

  ngAfterViewInit(): void {
    this.studentsService.getStudents().subscribe((students) => {
      const passed = students.filter((s) => s.score >= 5).length;
      const failed = students.length - passed;
      this.renderChart(passed, failed);
    });
  }

  private renderChart(passed: number, failed: number): void {
    new Chart(this.chartCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Aprobados', 'Suspendidos'],
        datasets: [
          {
            label: 'Alumnos',
            data: [passed, failed],
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
      },
    });
  }
}
