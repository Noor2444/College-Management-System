
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth/auth';
import { Results, ResultRecord } from '../results';

@Component({
  selector: 'app-student-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-results.html',
  styleUrl: './student-results.css'
})
export class StudentResults implements OnInit {

  results: ResultRecord[] = [];
  studentName = '';
  averagePercentage = 0;

  constructor(
    private resultsService: Results,
    private auth: Auth
  ) {}

  ngOnInit(): void {

    const user = this.auth.getCurrentUser();

    if (!user) {
      return;
    }

    this.studentName = user.name;

    this.resultsService.results$.subscribe(allResults => {

      this.results = allResults.filter(
        result =>
          result.studentEmail.toLowerCase() ===
          user.email.toLowerCase()
      );
      this.averagePercentage = this.results.length
        ? Number((
            this.results.reduce(
              (sum, result) => sum + result.percentage, 0
            ) / this.results.length
          ).toFixed(1))
        : 0;

    });
  }
}
