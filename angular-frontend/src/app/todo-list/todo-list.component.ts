import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../todo';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {
  private todoService = inject(TodoService);

  todos = signal<Todo[]>([]);
  newTitle = signal<string>('');
  editingTodoId = signal<number | null>(null);
  editTitle = signal<string>('');

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (data: Todo[]) => this.todos.set(data),
      error: (error: unknown) => console.error('Error loading todos:', error)
    });
  }

  addTodo(): void {
    const title = this.newTitle().trim();
    if (!title) return;

    this.todoService.createTodo({
      title,
      completed: false
    }).subscribe({
      next: (createdTodo: Todo) => {
        this.todos.update(current => [...current, createdTodo]);
        this.newTitle.set('');
      },
      error: (error: unknown) => console.error('Error creating todo:', error)
    });
  }

  startEdit(todo: Todo): void {
    this.editingTodoId.set(todo.id);
    this.editTitle.set(todo.title);
  }

  saveEdit(todo: Todo): void {
    const updatedTitle = this.editTitle().trim();
    if (!updatedTitle) return;

    const updatedTodo: Todo = {
      ...todo,
      title: updatedTitle
    };

    this.todoService.updateTodo(todo.id, updatedTodo).subscribe({
      next: (savedTodo: Todo) => {
        this.todos.update(current =>
          current.map(item => item.id === savedTodo.id ? savedTodo : item)
        );
        this.editingTodoId.set(null);
        this.editTitle.set('');
      },
      error: (error: unknown) => console.error('Error updating todo:', error)
    });
  }

  cancelEdit(): void {
    this.editingTodoId.set(null);
    this.editTitle.set('');
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos.update(current => current.filter(todo => todo.id !== id));
      },
      error: (error: unknown) => console.error('Error deleting todo:', error)
    });
  }

  toggleCompleted(todo: Todo): void {
    const updatedTodo: Todo = {
      ...todo,
      completed: !todo.completed
    };

    this.todoService.updateTodo(todo.id, updatedTodo).subscribe({
      next: (savedTodo: Todo) => {
        this.todos.update(current =>
          current.map(item => item.id === savedTodo.id ? savedTodo : item)
        );
      },
      error: (error: unknown) => console.error('Error toggling todo:', error)
    });
  }

  updateTitle(value: string): void {
    this.newTitle.set(value);
  }

  updateEditTitle(value: string): void {
    this.editTitle.set(value);
  }
}