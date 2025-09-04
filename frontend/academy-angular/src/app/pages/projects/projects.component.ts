import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';

interface ProjectCard {
  id: number;
  title: string;
  description: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم';
}

@Component({
  selector: 'app-projects',
  template: `
  <section class="projects-page container" dir="rtl">
    <header class="page-header">
      <h2 class="title">مشاريع مميزة</h2>
      <p class="subtitle">نماذج من المشاريع العملية التي ينجزها المتعلمون خلال البرامج والدورات</p>
    </header>
    <div *ngIf="loading" class="loading">جاري التحميل…</div>
    <div *ngIf="error" class="error">تعذّر جلب المشاريع، الرجاء المحاولة لاحقًا.</div>
    <div class="cards" *ngIf="!loading && !error">
      <article class="project-card" *ngFor="let p of projects">
        <div class="badge">{{ p.level }}</div>
        <div class="body">
          <h3 class="card-title">{{ p.title }}</h3>
          <p class="card-desc">{{ p.description }}</p>
          <button class="ghost" (click)="onPreview(p)">معاينة المشروع</button>
        </div>
      </article>
    </div>
    
    <!-- CTA Band -->
    <section class="cta-band" aria-label="ابدأ رحلتك التعليمية">
      <div class="cta-text">
        <h3>ابدأ رحلتك التعليمية اليوم</h3>
        <p>انضم إلى آلاف المتعلمين وارتقِ بمهاراتك مع برامج دراسية مجانية وشهادات معتمدة.</p>
      </div>
      <button class="cta-primary" (click)="goRegister()">سجّل الآن</button>
    </section>
  </section>
  `,
  styles: [`
  :host{display:block}
  .projects-page{padding:34px 0 80px}
  .container{max-width:1600px;width:98%;margin-inline:auto}
  .page-header{text-align:center;margin-bottom:18px}
  .page-header .title{margin:0 0 6px;font-size:32px;color:#0f1720}
  .page-header .subtitle{margin:0;color:#5b6773}
  .loading{padding:12px 16px;background:#eef5ff;border:1px solid #cfe2ff;border-radius:12px;color:#0d6efd;margin-bottom:16px}
  .error{padding:12px 16px;background:#fff1f0;border:1px solid #ffa39e;border-radius:12px;color:#cf1322;margin-bottom:16px}
  .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-bottom:26px}
  .project-card{position:relative;border:1px solid rgba(0,0,0,.08);border-radius:18px;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.06);padding:22px}
  .badge{position:absolute;top:12px;left:12px;background:#eef5ff;color:#0d6efd;border:1px solid #cfe2ff;padding:6px 10px;border-radius:999px;font-weight:700;font-size:12px}
  .body{display:flex;flex-direction:column;gap:10px}
  .card-title{margin:0;font-size:18px;color:#0f1720}
  .card-desc{margin:0;color:#5b6773}
  .ghost{align-self:flex-start;padding:10px 14px;border-radius:12px;border:1px solid #b6c2cf;background:#fff;color:#0d6efd;font-weight:700;cursor:pointer}
  .ghost:hover{background:#f3f7ff}

  /* CTA band */
  .cta-band{margin-top:96px;padding:28px;border-radius:18px;background: linear-gradient(135deg, #1f2c33, #263238); color:#fff;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .cta-text h3{margin:0 0 6px;font-size:24px}
  .cta-text p{margin:0;opacity:.9}
  .cta-primary{padding:12px 18px;border:none;border-radius:12px;background:#fff;color:#1f2c33;font-weight:800;cursor:pointer}
  .cta-primary:hover{filter:brightness(0.95)}
  @media (max-width: 900px){
    .cards{grid-template-columns:repeat(2,minmax(0,1fr));}
  }
  @media (max-width: 600px){
    .cards{grid-template-columns:1fr;}
    .cta-band{flex-direction:column;align-items:flex-start}
  }
  `]
})
export class ProjectsComponent implements OnInit {
  heading = 'مشاريع مميزة';
  sub = 'نماذج من المشاريع العملية التي ينجزها المتعلمون خلال البرامج والدورات';

  loading = false;
  error = false;
  projects: ProjectCard[] = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.fetchProjects();
  }

  private fetchProjects(): void {
    this.loading = true;
    this.error = false;

    // المصدر الأساسي: ProjectsMaster (قد يعود items/data/result)
    this.api.getProjectsMaster().subscribe({
      next: (res) => {
        console.log('projects ProjectsMaster raw', res);
        const list = Array.isArray(res) ? res : (res?.items || res?.data || res?.result || []);
        this.projects = Array.isArray(list) ? list.map((p: any) => ({
          id: p.projectId || p.id,
          title: p.projectNameL1 || p.projectName || p.title || 'مشروع بدون عنوان',
          description: p.description || p.projectDescription || '',
          level: (p.level === 'مبتدئ' || p.level === 'متوسط' || p.level === 'متقدم') ? p.level : 'متوسط'
        })) : [];

        if (!this.projects.length) {
          // fallback 1: ProjectsDetail
          this.api.getProjectsDetail().subscribe({
            next: (det) => {
              console.log('projects ProjectsDetail raw', det);
              const arr = Array.isArray(det) ? det : (det?.items || det?.data || det?.result || []);
              this.projects = Array.isArray(arr) ? arr.map((p: any) => ({
                id: p.projectId || p.id,
                title: p.projectNameL1 || p.projectName || p.title || 'مشروع بدون عنوان',
                description: p.description || p.projectDescription || '',
                level: (p.level === 'مبتدئ' || p.level === 'متوسط' || p.level === 'متقدم') ? p.level : 'متوسط'
              })) : [];

              if (!this.projects.length) {
                // fallback 2: حسب الأكاديمية إن وُجد
                const academyId = environment.academyId;
                if (academyId) {
                  this.api.getProjectsMasterByAcademy(academyId).subscribe({
                    next: (pm) => {
                      console.log('projects ProjectsMasterByAcademy raw', pm);
                      const arr2 = Array.isArray(pm) ? pm : (pm?.items || pm?.data || pm?.result || []);
                      this.projects = Array.isArray(arr2) ? arr2.map((p: any) => ({
                        id: p.projectId || p.id,
                        title: p.projectNameL1 || p.projectName || p.title || 'مشروع بدون عنوان',
                        description: p.description || p.projectDescription || '',
                        level: (p.level === 'مبتدئ' || p.level === 'متوسط' || p.level === 'متقدم') ? p.level : 'متوسط'
                      })) : [];
                    },
                    error: (e) => console.error('getProjectsMasterByAcademy error', e),
                    complete: () => { this.loading = false; }
                  });
                  return;
                }
              }
            },
            error: (e) => console.error('getProjectsDetail error', e),
            complete: () => { this.loading = false; }
          });
          return;
        }
      },
      error: () => { this.error = true; },
      complete: () => { this.loading = false; }
    });
  }

  onPreview(p: ProjectCard): void {
    // TODO: When project has a detail/preview route or URL, navigate/open it.
    // Temporary: navigate to register to encourage signup.
    this.router.navigate(['/register']);
  }

  goRegister(): void {
    this.router.navigate(['/register']);
  }
}
