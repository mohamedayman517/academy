import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-courses-section',
  template: `
    <section class="courses-section">
      <div class="container">
        <h2 class="section-title">أحدث الدورات</h2>

        <div *ngIf="loading">جاري التحميل...</div>
        <div *ngIf="error" class="error">حدث خطأ: {{ error }}</div>

        <div *ngIf="!loading && !error">
          <div *ngIf="courses?.length; else empty" class="courses-grid">
            <div class="course-card" *ngFor="let c of courses | slice:0:6">
              <img class="thumb" [src]="courseImage(c)" [alt]="c?.Title || c?.Name || 'Course'" />
              <h3 class="course-title">{{ c?.Title || c?.Name || 'دورة تدريبية' }}</h3>
              <p class="course-desc">{{ c?.Description || c?.Desc || '—' }}</p>
              <button class="btn-secondary" routerLink="/courses">عرض التفاصيل</button>
            </div>
          </div>
          <ng-template #empty>
            <div>لا توجد دورات حالياً.</div>
          </ng-template>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .error{color:#b00020}
    .courses-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
    .course-card{border:1px solid #eee;border-radius:10px;padding:12px;background:#fff}
    .thumb{width:100%;height:140px;object-fit:cover;border-radius:8px;background:#f5f5f5;margin-bottom:8px}
    .course-title{font-weight:600;margin:6px 0}
    .course-desc{color:#555;margin-bottom:8px}
  `]
})
export class CoursesSectionComponent implements OnInit {
  courses: any[] = [];
  loading = false;
  error: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch() {
    this.loading = true;
    this.error = null;
    this.api.getAcademyClaseDetail().subscribe({
      next: res => {
        this.courses = Array.isArray(res) ? res : (res?.courses || res?.details || []);
        this.loading = false;
      },
      error: err => {
        this.error = err?.message || 'خطأ غير متوقع';
        this.loading = false;
      }
    });
  }

  courseImage(c: any): string {
    const id = c?.Id || c?.id;
    const hasDirect = c?.ImageUrl || c?.Image || c?.ThumbnailUrl;
    if (hasDirect) return hasDirect;
    if (id) return `${environment.apiBaseUrl}/api/AcademyClaseDetail/${id}/image`;
    return 'assets/images/course_placeholder-DE1r9TwW.png';
  }
}
