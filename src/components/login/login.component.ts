import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  authService = inject(AuthService);
  fb = inject(FormBuilder);

  formMode = signal<'login' | 'register'>('login');
  authError = signal<string | null>(null);
  isLoading = signal(false);

  credentialsForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  toggleMode() {
    this.authError.set(null);
    this.formMode.update(mode => mode === 'login' ? 'register' : 'login');
  }
  
  async handleCredentialsSubmit() {
    if (this.credentialsForm.invalid) {
      return;
    }
    this.isLoading.set(true);
    this.authError.set(null);
    
    const { email, password } = this.credentialsForm.value;

    let error: string | null = null;
    if (this.formMode() === 'login') {
      error = await this.authService.signInWithEmail(email!, password!);
    } else {
      error = await this.authService.createUserWithEmail(email!, password!);
    }
    
    if (error) {
      this.authError.set(error);
    }
    this.isLoading.set(false);
  }

  async loginWithGoogle() {
    this.isLoading.set(true);
    this.authError.set(null);
    const error = await this.authService.loginWithGoogle();
    if(error) {
      this.authError.set(error);
    }
    this.isLoading.set(false);
  }
}
