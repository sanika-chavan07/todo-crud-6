import { Component, OnInit } from '@angular/core';
import {  Itodos } from '../../model/todo';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-todo-dashborad',
  templateUrl: './todo-dashborad.component.html',
  styleUrls: ['./todo-dashborad.component.scss']
})
export class TodoDashboradComponent implements OnInit {

   todosArr: Array<Itodos> = [
    
    {
      todoItem: 'JavaScript',
      todoId: '123',
      isCompleted: true
    },
    {
      todoItem: 'TypeScript',
      todoId: '124',
      isCompleted: false
    },
    {
      todoItem: 'Angular',
      todoId: '125',
      isCompleted: true
    },
    {
      todoItem: 'NodeJS',
      todoId: '126',
      isCompleted: false
    }
  ]
  editTodoObj!:Itodos
  

  constructor( private snackBar:SnackBarService ) { }


  ngOnInit(): void {
  }
getRemoveId(removeId:string){
  let getIndex=this.todosArr.findIndex(todo=>todo.todoId===removeId)


  let removeTodo=this.todosArr.splice(getIndex,1)
  this.snackBar.openSnackBar(`The TodoItem are ${removeId[0]} todoItem Remove Successfully!!!`)
}

  getNewTodo(todo: Itodos) {
    this.todosArr.push(todo)
    this.snackBar.openSnackBar(
      `The todoItem ${todo} added successfully !!!`
    )
  }
getEditTodo(editTodo:Itodos){
  this.editTodoObj=editTodo

}
  
getUpdatedTodo(updateTodo:Itodos){
  let GetIndex=this.todosArr.findIndex(t=>t.todoId===updateTodo.todoId)
  this.todosArr[GetIndex]=updateTodo
  this.snackBar.openSnackBar(`The TodoItem ${updateTodo}todoItem updateed Succefully!!!`)


}






}
