import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Admin Dashboard</h1>
      <p>Logged in as: {{user}} <button (click)="logout()">Logout</button></p>
      <hr/>
      <div class="card">
        <h3>Applicant: Alice Freeman</h3>
        <button (click)="viewApp()">View Application &rarr;</button>
      </div>
    </div>
  `,
  styles: [`
    .container { font-family: sans-serif; padding: 40px; }
    .card { border: 1px solid #ccc; padding: 20px; margin-top: 20px; }
    button { cursor: pointer; }
  `]
})
export class App implements OnInit {
  http = inject(HttpClient);
  user = '';

  ngOnInit() {
    this.http.get<any>('/api/auth/session').subscribe(d => this.user = d.user);
  }

  viewApp() { window.location.href = '/user-app/'; }
  
  logout() {
    this.http.post('/api/auth/logout', {}).subscribe(() => window.location.href = '/');
  }
}