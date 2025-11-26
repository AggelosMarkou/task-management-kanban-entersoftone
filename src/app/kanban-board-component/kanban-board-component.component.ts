import { Component, ChangeDetectionStrategy, ChangeDetectorRef, OnInit } from '@angular/core'; 
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { DataServiceService } from '../data-service.service';
import {MatIconModule} from '@angular/material/icon';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';



@Component({
  selector: 'app-kanban-board-component',
  standalone: true,
  imports: [MatIconModule,MatButtonModule, MatCardModule, MatChipsModule],
  changeDetection: ChangeDetectionStrategy.OnPush, 
  templateUrl: './kanban-board-component.component.html',
  styleUrl: './kanban-board-component.component.scss'
})
export class KanbanBoardComponentComponent implements OnInit {

  constructor(
    private dataService: DataServiceService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) { }

  tasks: any;
  tags: any;
  deletedTaskId: string | null = null;

  toDoTasks: any;
  inProgressTasks: any;
  completedTasks: any;
  inReviewTasks: any;

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    try {

      this.toDoTasks = [];
      this.inProgressTasks = [];
      this.completedTasks = [];
      this.inReviewTasks = [];
      this.tasks = await this.dataService.getTasks();
      this.tags = await this.dataService.getTags();

      for(let task of this.tasks.data) {
        for(let tag of this.tags.data) {
              if(tag._id === task.tag_id) {
                task['tag'] = tag.name;
              }
        }
        switch(task.status) {
          case 'to_do': 
            this.toDoTasks = this.toDoTasks || [];
            this.toDoTasks.push(task);
            break;
          case 'in_progress':
            this.inProgressTasks = this.inProgressTasks || [];
            this.inProgressTasks.push(task);
            break;
          case 'completed':
            this.completedTasks = this.completedTasks || [];
            this.completedTasks.push(task);
            break;
          case 'in_review':
            this.inReviewTasks = this.inReviewTasks || [];
            this.inReviewTasks.push(task);
            break;
        }
        
      }


      console.log('ToDO Tasks:', this.toDoTasks);
      console.log('Tasks Loaded:', this.tasks);
      console.log('Tags Loaded:', this.tags);

      this.cdr.markForCheck(); 

    } catch (error) {
      console.error('API Error Details:', error);
    }
  }

 async deleteTask (taskId: string) {
  await this.dataService.deleteTask(taskId);  
  await this.loadData();
}


async moveTask(taskId: string, nextStatus: string) {

  await this.dataService.moveTask(taskId, nextStatus);
  await this.loadData();

}

  openConfirmationDialog(signal: boolean, type: string,task_id:string,task_name:string): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      height: '450px',
      data: { signal,type,task_id,task_name },
      disableClose: true,
      autoFocus: false,
      restoreFocus: false

    });



    dialogRef.afterClosed().subscribe(signal => {
      if (signal) { 
        this.deleteTask(task_id);
      }
      return signal;

    });

  }











}