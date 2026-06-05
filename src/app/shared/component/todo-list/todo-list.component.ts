import { Component, Input, OnInit, Output } from '@angular/core';
import { Itodos } from '../../model/todo';
import { EventEmitter } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';


@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

@Input() getTodos !: Array<Itodos>
  @Output() emitRemoveId = new EventEmitter<string>();
@Output() emitEditTodo = new EventEmitter<Itodos>();
  constructor(
    private matdialog: MatDialog
  ) { }

ngOnInit(): void {
  console.log('Todos =>', this.getTodos);
}



   onTodoRemove(todoId: string) {
    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true;
    config.data = `Are you sure, you want to remove the Todo with id ${todoId}`

    let matDialogRef = this.matdialog.open(GetConfirmComponent, config)

    matDialogRef.afterClosed()
      .subscribe(getConfirmation => {
        if (getConfirmation === true) {
          this.emitRemoveId.emit(todoId)
        }
      })
  }


  

  trackByFunc(index: number, item: Itodos) {
    return item.todoId;
  }

 onEdit(editTodo : Itodos){
    this.emitEditTodo.emit(editTodo)
  }

 
  }

