import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class Calculator {
  num1: number = 0 ;
  num2: number = 0 ;
  result: number = 0 ;

  add(){
    this.result = this.num1 + this.num2;
    this.num1=0;
    this.num2=0;
  }

  subtract(){
    this.result = this.num1 - this.num2
    this.num1=0;
    this.num2=0;
  }

  multiply(){
    this.result = this.num1 * this.num2
    this.num1=0;
    this.num2=0;
  }

  divide(){
    if(this.num2 !== 0){
      this.result = this.num1 / this.num2
      this.num1=0;
      this.num2=0;
    }
    else{
      alert("Division by Zero is not possible")
    }
  }
}
