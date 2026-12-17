import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentClassDetails } from './student-class-details';

describe('StudentClassDetails', () => {
  let component: StudentClassDetails;
  let fixture: ComponentFixture<StudentClassDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentClassDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentClassDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
