import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})
export class ReactiveForm {
  userForm: FormGroup;
  //here formbuilder is inbuilt service provided by angular that simplifies creation of fg,fc..
  //injecting service --dependancy injection
  constructor(private fb : FormBuilder){ 
  this.userForm = this.fb.group({
    name:['',[Validators.required, Validators.minLength(3)]],
    email:['',[Validators.required, Validators.email]],
    password:['',Validators.required, Validators.minLength(8)]
  });
}
  //this is writing manually if not injected service
/*  
  userForm = new FormGroup({
      name : new FormControl(''),
      email : new FormControl('')
  });
*/
  onSubmit(){
    console.log(this.userForm.value);
    this.userForm.reset()
  }
}
