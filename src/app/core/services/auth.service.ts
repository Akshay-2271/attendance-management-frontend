import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

import { User } from '../../models/user.model';
import { USERS } from '../../mock-data/users';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly STORAGE_KEY = 'loggedInUser';

  login(email: string, password: string): Observable<User> {

    const user = USERS.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return throwError(() => new Error('Invalid email or password'));
    }

    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));

    return of(user).pipe(delay(500));
  }

  logout(): void {
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  getCurrentUser(): User | null {
    const user = sessionStorage.getItem(this.STORAGE_KEY);

    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  getUserRole(): string | null {
    return this.getCurrentUser()?.role ?? null;
  }
}