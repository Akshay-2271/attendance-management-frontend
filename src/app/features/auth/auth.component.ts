import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  loginForm!: FormGroup;

  errorMessage= '';

  constructor(private fb :FormBuilder,
    private authService: AuthService,
    private router: Router
  ){ }

  ngOnInit(): void{
    this.loginForm = this.fb.group({
      email:['', [Validators.required, Validators.email]],
      password:['', Validators.required]
    })
  }

  login(){
    if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
}

    const{email, password}=this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next:(user)=>{
        if(user.role==='manager'){
          this.router.navigate(['/manager']);
      }
      else{
        this.router.navigate(['/staff']);
      }
    },
    error:()=>{
      this.errorMessage='Invalid Email or Password';
    }
    });
  }

}
