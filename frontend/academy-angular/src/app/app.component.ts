import { Component } from '@angular/core';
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

  constructor(private auth: AuthService) {
    this.isAuthenticated$ = this.auth.isAuthenticated$;
    this.userName$ = this.auth.userName$;
  }

  logout(): void {
    this.auth.logout();
  }
}
