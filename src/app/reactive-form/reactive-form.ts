import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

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
    password:['',Validators.required, Validators.minLength(8)],
    skills : this.fb.array([]) //formarray
  });
}
  //this is writing manually if not injected service
/*  
  userForm = new FormGroup({
      name : new FormControl(''),
      email : new FormControl('')
  });
*/

  //getter to access formarray
  get skills():FormArray{
    return this.userForm.get('skills') as FormArray;
  }

  //add a new empty formcontrol to push the skills
  addSkills(){
    this.skills.push(this.fb.control(''));
  }
  onSubmit(){
    console.log(this.userForm.value);
    this.userForm.reset()
  }
}
