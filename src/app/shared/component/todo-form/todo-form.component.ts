import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';
import { TodoService } from '../../service/todo.service';
import { Itodos } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnChanges {

  @Output() emitNewTodo = new EventEmitter<Itodos>();
  @Output() emitUpdateTodo = new EventEmitter<Itodos>();

  @Input() getEditObj!: Itodos;

  @ViewChild('todoform') todoform!: NgForm;

  isInEditMode = false;

  constructor(private todoservice: TodoService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['getEditObj']?.currentValue && this.todoform) {
      this.isInEditMode = true;
      this.todoform.form.patchValue(this.getEditObj);
    }
  }

  onTodoAdd() {
    if (this.todoform.valid) {

      const todo: Itodos = {
        ...this.todoform.value,
        todoId: this.todoservice.uuid()
      };

      this.emitNewTodo.emit(todo);
      this.todoform.reset();
    }
  }

    onTodoUpdate() {
    if (this.todoform.valid) {
      let UPDATED_OBJ: Itodos = {
        ...this.todoform.value,
        todoId: this.getEditObj.todoId
      }
      this.emitUpdateTodo.emit(UPDATED_OBJ)
      this.todoform.reset()
      this.isInEditMode = false
    }
}
}