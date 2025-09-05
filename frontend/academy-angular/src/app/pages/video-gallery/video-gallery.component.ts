import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-video-gallery',
  template: `
    <section class="container">
      <h1>مكتبة الفيديوهات</h1>
      <div class="toolbar">
        <input type="text" [(ngModel)]="q" (keydown.enter)="applyFilter()" placeholder="ابحث عن فيديو..."/>
        <button (click)="applyFilter()">بحث</button>
      </div>

      <div *ngIf="loading">جاري التحميل...</div>
      <div *ngIf="error" class="error">حدث خطأ: {{ error }}</div>

      <div *ngIf="!loading && !error">
        <div *ngIf="paged?.length; else noData" class="grid">
          <a class="card" *ngFor="let v of paged" [routerLink]="['/video', v?.Id || v?.id]">
            <div class="thumb"></div>
            <div class="title">{{ v?.Title || v?.Name || ('فيديو #' + (v?.Id || v?.id)) }}</div>
          </a>
        </div>
        <ng-template #noData>
          <div>لا توجد فيديوهات متاحة حالياً.</div>
        </ng-template>
        <div class="pagination" *ngIf="total > pageSize">
          <button (click)="prevPage()" [disabled]="page<=1">السابق</button>
          <span>صفحة {{ page }} من {{ totalPages }}</span>
          <button (click)="nextPage()" [disabled]="page>=totalPages">التالي</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container{padding:24px}
    .error{color:#b00020}
    .toolbar{display:flex;gap:8px;align-items:center;margin:12px 0}
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
    .card{display:block;border:1px solid #eee;border-radius:8px;padding:12px;text-decoration:none;color:inherit;background:#fff}
    .thumb{height:120px;background:#f0f0f0;border-radius:6px;margin-bottom:8px}
    .title{font-weight:600}
    .pagination{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:12px}
  `]
})
export class VideoGalleryComponent implements OnInit {
  items: any[] = [];
  filtered: any[] = [];
  loading = false;
  error: string | null = null;
  q = '';
  page = 1;
  pageSize = 12;
  get total() { return this.filtered.length; }
  get totalPages() { return Math.max(1, Math.ceil(this.total / this.pageSize)); }
  get paged() {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch() {
    this.loading = true;
    this.error = null;
    this.api.getProgramsContentDetail().subscribe({
      next: res => {
        this.items = Array.isArray(res) ? res : (res?.details || []);
        this.applyFilter();
        this.loading = false;
      },
      error: err => {
        this.error = err?.message || 'خطأ غير متوقع';
        this.loading = false;
      }
    });
  }

  applyFilter() {
    const q = (this.q || '').toLowerCase().trim();
    let list = [...this.items];
    if (q) {
      list = list.filter(v =>
        (v?.Title || v?.Name || '').toString().toLowerCase().includes(q)
      );
    }
    this.filtered = list;
    this.page = 1;
  }

  nextPage(){ if (this.page < this.totalPages) this.page += 1; }
  prevPage(){ if (this.page > 1) this.page -= 1; }
}
