
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ResultRecord {
  studentEmail: string;
  studentName: string;
  className: string;
  subject: string;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  teacherName: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class Results {

  private readonly storageKey = 'collegeResults';

  private resultsSubject = new BehaviorSubject<ResultRecord[]>(
    this.loadResults()
  );

  results$ = this.resultsSubject.asObservable();

  private loadResults(): ResultRecord[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      ) as ResultRecord[];
    } catch {
      return [];
    }
  }

  getResults(): ResultRecord[] {
    return this.resultsSubject.value;
  }

  getStudentResults(email: string): ResultRecord[] {
    return this.resultsSubject.value.filter(
      result =>
        result.studentEmail.toLowerCase() === email.toLowerCase()
    );
  }

  saveResult(result: ResultRecord): void {
    const records = [...this.resultsSubject.value];

    const existingIndex = records.findIndex(item =>
      item.studentEmail.toLowerCase() === result.studentEmail.toLowerCase() &&
      item.className === result.className &&
      item.subject === result.subject
    );

    if (existingIndex >= 0) {
      records[existingIndex] = result;
    } else {
      records.push(result);
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(records)
    );

    this.resultsSubject.next(records);
  }
}
