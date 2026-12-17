
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassService, ClassItem } from '../class';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-classes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-classes.html',
  styleUrl: './student-classes.css'
})
export class StudentClasses {

  classes: ClassItem[] = [];

  constructor(private classService: ClassService) {
    this.classService.classes$.subscribe(classes => {
      this.classes = classes;
    });
  }
}
