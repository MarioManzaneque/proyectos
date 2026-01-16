import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { TestService } from '../../core/services/test.service';
import { Task, TasksService } from '../../core/services/tasks.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks implements OnInit {
  private readonly testService = inject(TestService)
  tasks = signal<Task[]>([]);
  newTaskTitle = signal('');
  constructor(private tsaksService: TasksService) { }
  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.tsaksService.getTasks().subscribe(tasks => {
      this.tasks.set(tasks);
    })
  }

  addTask() {
    const title = this.newTaskTitle();
    if (!title.trim()) return;

    this.tsaksService.createTask(title).subscribe(task => {
      this.tasks.update(list => [...list, task]);
      this.newTaskTitle.set('');
    })
  }

  toggleTask(task: Task) {
    const updatedTask = { ...task, completed: !task.completed };
    this.tsaksService.updateTask(updatedTask).subscribe(() => {
      task.completed = updatedTask.completed;
    });
  }

  deleteTask(task: Task) {
    this.tsaksService.deleteTask(task.id).subscribe(() => {
      this.tasks.update(list => list.filter(deletedTask => deletedTask.id !== task.id));
    })
  }

  onTitleChange(value: string) {
    this.newTaskTitle.set(value);
  }

}
