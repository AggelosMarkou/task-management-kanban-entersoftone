import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KanbanBoardComponentComponent } from './kanban-board-component/kanban-board-component.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,KanbanBoardComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'task-management';
}
