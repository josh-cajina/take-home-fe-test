import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface Session {
  isAuthenticated: boolean;
  user?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  // We call the Gateway API directly
  // Browser URL: localhost:5000/user-app
  // API URL:     localhost:5000/api/auth/session
  // Result:      Cookies are sent automatically (Same-Origin)
  checkSession(): Observable<Session> {
    return this.http.get<Session>('/api/auth/session').pipe(
      catchError(() => of({ isAuthenticated: false }))
    );
  }

  logout() {
    // We can trigger the logout endpoint, then reload to force a redirect
    this.http.post('/api/auth/logout', {}).subscribe(() => {
      window.location.href = '/'; // Send them back to Next.js (Root)
    });
  }
}