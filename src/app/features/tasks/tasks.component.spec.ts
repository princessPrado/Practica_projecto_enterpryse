import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksComponent } from './tasks.component';
import { TaskService } from './task.service';

class MockTaskService {
  private data = [] as any[];
  async init() {}
  getAll() { return this.data; }
  add(t: any) { this.data = [{ id: 1, ...t }, ...this.data]; return this.data; }
  update(t: any) { this.data = this.data.map(x => x.id === t.id ? t : x); return this.data; }
  remove(id: number) { this.data = this.data.filter(x => x.id !== id); return this.data; }
}

describe('TasksComponent', () => {
  let component: TasksComponent;
  let fixture: ComponentFixture<TasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksComponent],
      providers: [{ provide: TaskService, useClass: MockTaskService }]
    }).compileComponents();

    fixture = TestBed.createComponent(TasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('form should be invalid initially', () => {
    expect(component.form.invalid).toBeTrue();
  });
});