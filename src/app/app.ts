import { JsonPipe } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('anjular-programs');
  constructor(@Inject('APP_NAME') public appName:string){}
  user = {
    name :'',
    email : '',
    gender : ''
  }
  onSubmit(form:any){
    console.log("Form submitted" , form.value)
    alert("Form submitted :" + JSON.stringify(form.value))
    form.reset()
  }
}
