import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DatabaseClass {
  classId: number;
  className: string;
  subject: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ClassApi {

  private apiUrl = 'http://localhost:5209/api/Classes';

  constructor(private http: HttpClient) {}

  getClasses(): Observable<DatabaseClass[]> {
    return this.http.get<DatabaseClass[]>(this.apiUrl);
  }
}