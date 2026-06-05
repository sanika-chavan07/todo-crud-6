import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDashboradComponent } from './todo-dashborad.component';

describe('TodoDashboradComponent', () => {
  let component: TodoDashboradComponent;
  let fixture: ComponentFixture<TodoDashboradComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoDashboradComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDashboradComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
