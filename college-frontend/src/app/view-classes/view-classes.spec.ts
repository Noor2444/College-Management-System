import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewClasses } from './view-classes';

describe('ViewClasses', () => {
  let component: ViewClasses;
  let fixture: ComponentFixture<ViewClasses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewClasses],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewClasses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
