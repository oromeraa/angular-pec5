import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Papa } from 'ngx-papaparse';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { StudentDTO } from '../models/student.dto';

@Injectable({ providedIn: 'root' })
export class StudentsService {
  private csvUrl = 'assets/notas_alumnos.csv';

  constructor(private papa: Papa, private http: HttpClient) {}

  getStudents(): Observable<StudentDTO[]> {
    return this.http.get(this.csvUrl, { responseType: 'text' }).pipe(
      map((csv) => {
        const parsedData = this.papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (result) => {
            console.log('Parsed', result);
          },
        });

        const students: StudentDTO[] = parsedData.data.map((item: any) => ({
          id: Number(item.ID_Alumno),
          name: item.Nombre,
          surname: item.Apellidos,
          gender: item.Sexo,
          score: Number(item.Nota_Final),
          absences: Number(item.Faltas_Asistencia),
        }));

        return students;
      }),
      catchError((error) => {
        console.error('Error loading CSV file:', error);
        return of([]);
      })
    );
  }
}
