import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrls: ['./child.css','']
})
export class Child {
  @Output() thankParent = new EventEmitter<string>();
  sendData(){
    this.thankParent.emit("Thank you for the chocolate!")
  }
}
