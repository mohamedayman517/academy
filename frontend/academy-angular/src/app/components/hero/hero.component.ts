import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">
              تعلم بذكاء، وابدأ<br>
              مسيرتك المهنية الآن
            </h1>
            <p class="hero-description">
              دورات وبرامج مجانية عالية الجودة مع شهادات معتمدة ومحتوى عملي مركز.
            </p>
            <div class="hero-buttons">
              <button class="btn-primary" routerLink="/register">ابدأ الآن مجاناً
                <span aria-hidden="true">→</span>
              </button>
              <button class="btn-secondary" routerLink="/courses">تصفح الدورات</button>
            </div>
          </div>
          <div class="hero-image">
            <img src="assets/images/hero_image-DNn0LS72.png" alt="Students Learning" class="hero-img">
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section{background: var(--gradient); color: #fff; padding: 60px 0}
    .hero-content{display:grid; grid-template-columns: 1.1fr 0.9fr; align-items:center; gap: 30px}
    .hero-title{margin:0 0 10px 0; font-size: 40px; line-height:1.2}
    .hero-description{margin:0 0 18px 0; color: rgba(255,255,255,0.9)}
    .hero-buttons{display:flex; gap:12px}
    .btn-primary{background:#fff; color: var(--primary-dark); border:none; padding:12px 18px; border-radius:10px; font-weight:600; cursor:pointer}
    .btn-secondary{background:transparent; color:#fff; border:1px solid rgba(255,255,255,0.6); padding:12px 18px; border-radius:10px; font-weight:600; cursor:pointer}
    .btn-primary:hover{opacity:0.95}
    .btn-secondary:hover{background: rgba(255,255,255,0.08)}
    .hero-image{display:flex; justify-content:center}
    .hero-img{width:100%; max-width:520px; border-radius:16px; box-shadow: 0 10px 30px rgba(0,0,0,0.25)}
    @media (max-width: 992px){ .hero-content{grid-template-columns: 1fr; text-align:center} .hero-buttons{justify-content:center} }
  `]
})
export class HeroComponent {}
