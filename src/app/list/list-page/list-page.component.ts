import { Component } from '@angular/core';
import { StudentDTO } from '../../shared/models/student.dto';
import { StudentsService } from '../../shared/services/students.service';

@Component({
  selector: 'app-list-page',
  templateUrl: './list-page.component.html',
  styleUrl: './list-page.component.scss',
})
export class ListPageComponent {
  students: StudentDTO[] = [];

  constructor(private studentsService: StudentsService) {}

  ngOnInit(): void {
    this.studentsService.getStudents().subscribe((students) => {
      this.students = students;
    });
  }
}
