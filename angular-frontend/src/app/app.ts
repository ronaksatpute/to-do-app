import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav style="background:#0d6efd;color:white;padding:10px">
      <a routerLink="/todos" style="color:white;text-decoration:none;font-weight:bold">
        Todo App
      </a>
    </nav>

    <div style="padding:20px">
      <router-outlet></router-outlet>
    </div>
  `
})
export class App {}