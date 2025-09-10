import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observables',
  imports: [],
  templateUrl: './observables.html',
  styleUrl: './observables.css'
})
export class Observables {
    obs1 = new Observable((subscriber)=>{
    subscriber.next('1');
    subscriber.next('2');
    //asynchronous way
    setTimeout(()=>{
      subscriber.next('3');
      subscriber.complete();
    },2000)
  });
  constructor(){
    this.obs1.subscribe({
    next (x){
      console.log('The values: '+x)
    },
    error(err){
      console.error('Error occured')
    },
    complete(){
      console.log('Everthing completed')
    },    
  });
  }
}
