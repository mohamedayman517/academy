import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isAuthenticated$ = new BehaviorSubject<boolean>(false);
  private _userName$ = new BehaviorSubject<string | null>(null);

  isAuthenticated$ = this._isAuthenticated$.asObservable();
  userName$ = this._userName$.asObservable();

  constructor() {
    this.syncFromStorage();
    // React to changes from other tabs
    window.addEventListener('storage', (e) => {
      if (e.key === 'access_token' || e.key === 'token') {
        this.syncFromStorage();
      }
    });
  }

  getToken(): string | null {
    return localStorage.getItem('access_token') || null;
  }

  syncFromStorage(): void {
    const token = this.getToken();
    if (token) {
      const name = this.extractNameFromToken(token);
      this._userName$.next(name);
      this._isAuthenticated$.next(true);
    } else {
      this._userName$.next(null);
      this._isAuthenticated$.next(false);
    }
  }

  setToken(token: string): void {
    // normalize: store raw token without 'Bearer ' prefix
    const raw = token?.toLowerCase().startsWith('bearer ')
      ? token.slice(7)
      : token;
    localStorage.setItem('access_token', raw);
    localStorage.setItem('token', raw);
    this.syncFromStorage();
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('token');
    this.syncFromStorage();
  }

  private extractNameFromToken(token: string): string | null {
    try {
      const payload = this.decodeJwt(token);
      if (!payload) return null;
      // Common claim names across backends
      return (
        payload.name ||
        payload.fullName ||
        (payload.given_name && payload.family_name ? `${payload.given_name} ${payload.family_name}` : null) ||
        payload.unique_name ||
        payload.preferred_username ||
        payload.email ||
        null
      );
    } catch {
      return null;
    }
  }

  private decodeJwt(token: string): any | null {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    try {
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  }
}
