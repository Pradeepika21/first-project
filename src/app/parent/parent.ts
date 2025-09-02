import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [FormsModule, CommonModule, Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
  childMessage = '';

  receiveThanks(message:string){
    this.childMessage=message;
    console.log("message from child" , message)
  }
  
}
