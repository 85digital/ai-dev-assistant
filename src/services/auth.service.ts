

import { Injectable, signal } from '@angular/core';
import { 
  onAuthStateChanged, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  AuthError
} from 'firebase/auth';
import { auth } from '../firebase.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(null);

  constructor() {
    onAuthStateChanged(auth, (user) => {
      this.user.set(user);
    });
  }

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      return null;
    } catch (error) {
      console.error('Google sign-in error', error);
      return this.formatAuthError(error as AuthError);
    }
  }

  async createUserWithEmail(email: string, password: string): Promise<string | null> {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      return null;
    } catch (error) {
      console.error('Email sign-up error', error);
      return this.formatAuthError(error as AuthError);
    }
  }

  async signInWithEmail(email: string, password: string): Promise<string | null> {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return null;
    } catch (error) {
      console.error('Email sign-in error', error);
      return this.formatAuthError(error as AuthError);
    }
  }

  async logout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error', error);
    }
  }

  private formatAuthError(error: AuthError): string {
    // FIX: Corrected the type assertion to handle cases where the compiler cannot
    // verify type overlap. Casting to 'unknown' first is the recommended approach.
    switch ((error as unknown as { code: string }).code) {
      case 'auth/email-already-in-use':
        return 'This email address is already registered. Please sign in.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Invalid email or password. Please try again.';
      case 'auth/weak-password':
        return 'The password is too weak. Please use at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }
}
