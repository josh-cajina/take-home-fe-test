import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div *ngIf="loading" class="loading">Connecting to Gateway...</div>

      <div *ngIf="!loading && user" class="card" [class.admin-mode]="role === 'Admin'">
        
        <div *ngIf="role === 'Admin'" class="admin-banner">
          ADMIN VIEW MODE: {{ user }}
        </div>

        <div class="header">
          <h1>User Application</h1>
          <span class="badge">{{ role }}</span>
        </div>
        
        <div *ngIf="role === 'Admin'">
          <p>You are reviewing the application data as an Administrator.</p>
          <hr/>
        </div>

        <p class="welcome" *ngIf="role !== 'Admin'">
          Welcome back, {{ user }}
        </p>
        
        <div class="actions">
          <button (click)="goBack()" class="btn-secondary">
            {{ role === 'Admin' ? 'Back to Dashboard' : 'Back to Home' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { font-family: sans-serif; display: flex; justify-content: center; padding-top: 50px; background: #f0fdf4; min-height: 100vh; }
    .card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 400px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    h1 { font-size: 1.5rem; color: #166534; margin: 0; }
    .badge { background: #dcfce7; color: #166534; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; }
    .actions { display: flex; gap: 10px; flex-direction: column; margin-top: 20px; }
    button { padding: 10px; border-radius: 6px; border: none; cursor: pointer; font-weight: bold; }
    .btn-secondary { background: #e5e7eb; color: #374151; }
    .admin-mode { border: 2px solid #6366f1; }
    .admin-banner { background: #6366f1; color: white; padding: 10px; margin: -2rem -2rem 1rem -2rem; border-radius: 10px 10px 0 0; text-align: center; font-weight: bold; font-size: 0.9rem; }
  `]
})
export class App implements OnInit {
  http = inject(HttpClient);
  user = '';
  role = '';
  loading = true;

  ngOnInit() {
    this.http.get<any>('/api/auth/session').subscribe({
      next: (d) => {
        this.user = d.user;
        this.role = d.role;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  goBack() {
    // TRAILING SLASH FIX:
    if (this.role === 'Admin') {
      window.location.href = '/admin-app/'; // Back to Admin Dashboard
    } else {
      window.location.href = '/'; // Back to Next.js Home
    }
  }
}