import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClassService, ClassItem } from '../class';

@Component({
  selector: 'app-student-class-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-class-details.html',
  styleUrl: './student-class-details.css'
})
export class StudentClassDetails {

  classDetails: ClassItem | undefined;

  constructor(
    private route: ActivatedRoute,
    private classService: ClassService
  ) {
    this.route.paramMap.subscribe(params => {
      const className = params.get('className');

      this.classDetails = this.classService
        .getClasses()
        .find(item => item.className === className);
    });
  }
}
