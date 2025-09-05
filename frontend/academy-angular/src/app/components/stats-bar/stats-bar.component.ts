import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-bar',
  template: `
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <circle cx="8" cy="8" r="3.5" />
                <path d="M2.5 18a5.5 5.5 0 0 1 11 0" />
                <circle cx="16.5" cy="7" r="3" />
                <path d="M14 18c.6-2.2 2.7-3.8 5-3.8 2.5 0 4.5 1.8 4.5 3.8" />
              </svg>
            </div>
            <div class="stat-number">50,000+</div>
            <div class="stat-label">طالب مسجل</div>
          </div>

          <div class="stat-item">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v14.5A2.5 2.5 0 0 1 17.5 20H6.5A2.5 2.5 0 0 1 4 17.5V5.5Z" />
                <path d="M4 6h13.5A2.5 2.5 0 0 1 20 8.5V3" />
                <path d="M8 8h6M8 11h5" />
              </svg>
            </div>
            <div class="stat-number">300+</div>
            <div class="stat-label">دورة تدريبية</div>
          </div>

          <div class="stat-item">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <circle cx="12" cy="8" r="4.5" />
                <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
              </svg>
            </div>
            <div class="stat-number">1,000+</div>
            <div class="stat-label">شهادة معتمدة</div>
          </div>

          <div class="stat-item">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a15 15 0 0 1 0 18" />
                <path d="M12 3a15 15 0 0 0 0 18" />
              </svg>
            </div>
            <div class="stat-number">15+</div>
            <div class="stat-label">دولة</div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .stats-section{background:#fff;padding:36px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
    .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
    .stat-item{background:linear-gradient(135deg,#2a76d2 0%, #1e3c72 100%);color:#fff;border-radius:12px;padding:18px;display:flex;align-items:center;gap:14px;box-shadow: var(--shadow)}
    .stat-icon{width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center}
    .stat-icon svg{stroke:#fff;fill:none}
    .stat-number{font-size:20px;font-weight:700}
    .stat-label{opacity:0.9}
    @media (max-width: 900px){ .stats-grid{grid-template-columns:repeat(2,1fr);} }
    @media (max-width: 520px){ .stats-grid{grid-template-columns:1fr;} }
  `]
})
export class StatsBarComponent {}
