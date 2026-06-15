import { Component, OnInit } from '@angular/core';
import { StudentDTO } from '../../shared/models/student.dto';
import { StudentsService } from '../../shared/services/students.service';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent implements OnInit {
  students: StudentDTO[] = [];

  constructor(private studentsService: StudentsService) {}

  ngOnInit(): void {
    this.studentsService.getStudents().subscribe((students) => {
      this.students = students;
    });
  }
}
