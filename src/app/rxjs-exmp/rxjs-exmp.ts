import { Component } from '@angular/core';
import { from } from 'rxjs';

@Component({
  selector: 'app-rxjs-exmp',
  imports: [],
  templateUrl: './rxjs-exmp.html',
  styleUrl: './rxjs-exmp.css'
})
export class RxjsExmp {
  constructor(){
    const exmp1 = from([1,2,3,4,5]) ;
    exmp1.subscribe({
      next:value =>console.log(value),
      complete: ()=>console.log('completed')
    })
  }
}
