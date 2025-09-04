import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'أكاديمية الإبداع';
  currentYear: number = new Date().getFullYear();
  isAuthenticated$: Observable<boolean>;
  userName$: Observable<string | null>;
  headerQuery: string = '';

  constructor(private auth: AuthService, private router: Router) {
    this.isAuthenticated$ = this.auth.isAuthenticated$;
    this.userName$ = this.auth.userName$;
  }

  onHeaderSearch(): void {
    const q = (this.headerQuery || '').trim();
    this.router.navigate(['/courses'], { queryParams: q ? { q } : {} });
  }

  logout(): void {
    this.auth.logout();
  }
}
