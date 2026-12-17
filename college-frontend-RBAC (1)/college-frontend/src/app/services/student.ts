
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Student {

  private apiUrl = 'http://localhost:5209/api/Students';

  constructor(private http: HttpClient) {}

  // Database se students get karna
  getStudents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Database mein new student add karna
  addStudent(student: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, student);
  }

  // Student ko class assign karna
  assignClass(studentId: number, classId: number): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${studentId}/assign-class`,
      { classId: classId }
    );
  }
}
