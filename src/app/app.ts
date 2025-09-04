import { CommonModule, JsonPipe } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReactiveForm } from './reactive-form/reactive-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, JsonPipe, CommonModule, ReactiveForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('anjular-programs');
  constructor(@Inject('APP_NAME') public appName:string){} //@inject example
  //template driven forms
  user = {
    name :'',
    email : '',
    password : '',
    gender : '',
    message : ''
  }
  cities = ['Chennai', 'Bangalore', 'Mumbai','Pune'];
  onSubmit(form:any){
    console.log("Form submitted" , form.value)
    alert("Form submitted :" + JSON.stringify(form.value))
    form.reset()
  }
}
