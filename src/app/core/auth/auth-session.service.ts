import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly authStateSubject = new BehaviorSubject<boolean>(
    !!sessionStorage.getItem('user')
  );

  readonly authState$ = this.authStateSubject.asObservable();

  setAuthState(isLoggedIn: boolean): void {
    this.authStateSubject.next(isLoggedIn);
  }
}