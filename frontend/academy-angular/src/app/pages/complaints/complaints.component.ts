import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-complaints',
  template: `
    <section class="container">
      <h1>الشكاوى</h1>
      <p>عرض وإدارة الشكاوى</p>

      <!-- Filters Toolbar -->
      <div class="toolbar">
        <input type="text" [(ngModel)]="q" (keydown.enter)="applyFilters()" placeholder="ابحث في العنوان/الوصف"/>
        <select [(ngModel)]="selectedStatus" (change)="applyFilters()">
          <option [ngValue]="null">كل الحالات</option>
          <option *ngFor="let s of statuses" [ngValue]="s?.Id || s?.id">{{ s?.Name || s?.StatusName || s?.Title }}</option>
        </select>
        <input type="date" [(ngModel)]="fromDate" (change)="applyFilters()"/>
        <input type="date" [(ngModel)]="toDate" (change)="applyFilters()"/>
        <button (click)="applyFilters()">تطبيق</button>
        <button (click)="resetFilters()">إعادة ضبط</button>
      </div>

      <div *ngIf="loading">جاري التحميل...</div>
      <div *ngIf="error" class="error">حدث خطأ: {{ error }}</div>

      <div *ngIf="!loading && !error">
        <div *ngIf="pagedComplaints?.length; else noData" class="list">
          <div class="card" *ngFor="let c of pagedComplaints">
            <div class="title">{{ c?.Title || c?.Subject || c?.id || 'Complaint' }}</div>
            <div class="meta">
              الحالة: {{ c?.StatusName || c?.Status || 'غير محدد' }}
            </div>
            <pre class="json">{{ c | json }}</pre>
          </div>
        </div>
        <ng-template #noData>
          <div>لا توجد شكاوى للعرض.</div>
        </ng-template>

        <!-- Pagination -->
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
    .list{display:grid;gap:12px}
    .card{border:1px solid #eee;border-radius:8px;padding:12px;background:#fff}
    .title{font-weight:600;margin-bottom:4px}
    .meta{color:#555;margin-bottom:8px}
    .json{background:#fafafa;padding:8px;border-radius:6px;max-height:200px;overflow:auto}
    .toolbar{display:flex;gap:8px;align-items:center;margin:12px 0;flex-wrap:wrap}
    .pagination{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:12px}
  `]
})
export class ComplaintsComponent implements OnInit {
  complaints: any[] = [];
  filtered: any[] = [];
  loading = false;
  error: string | null = null;
  // filters
  q = '';
  statuses: any[] = [];
  selectedStatus: string | null = null;
  fromDate: string | null = null;
  toDate: string | null = null;
  // pagination
  page = 1;
  pageSize = 10;
  get total() { return this.filtered.length; }
  get totalPages() { return Math.max(1, Math.ceil(this.total / this.pageSize)); }
  get pagedComplaints() {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchStatuses();
    this.fetchComplaints();
  }

  fetchComplaints(): void {
    this.loading = true;
    this.error = null;
    this.api.getComplaintsStudent().subscribe({
      next: (res) => {
        // Backend returns array directly or wrapped; support both
        this.complaints = Array.isArray(res) ? res : (res?.complaints || []);
        this.applyClientFilter();
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.message || 'خطأ غير متوقع';
        this.loading = false;
      }
    });
  }

  fetchStatuses(): void {
    try {
      this.api.getComplaintsStatus().subscribe({
        next: res => {
          this.statuses = Array.isArray(res) ? res : (res?.status || res?.items || []);
        },
        error: _ => {}
      });
    } catch {}
  }

  applyClientFilter() {
    const q = (this.q || '').toLowerCase().trim();
    let list = [...this.complaints];
    if (q) {
      list = list.filter(c =>
        (c?.Title || c?.Subject || '').toString().toLowerCase().includes(q) ||
        (c?.Description || '').toString().toLowerCase().includes(q)
      );
    }
    this.filtered = list;
    this.page = 1;
  }

  applyFilters() {
    // Date or status filters use API; text uses client-side filtering
    if (this.selectedStatus) {
      this.loading = true;
      this.api.getComplaintsStudentByStatus(String(this.selectedStatus)).subscribe({
        next: res => {
          this.complaints = Array.isArray(res) ? res : (res?.complaints || []);
          this.applyClientFilter();
          this.loading = false;
        },
        error: err => { this.error = err?.message || 'خطأ غير متوقع'; this.loading = false; }
      });
      return;
    }
    if (this.fromDate || this.toDate) {
      this.loading = true;
      this.api.getComplaintsStudentRange(this.fromDate || '', this.toDate || '').subscribe({
        next: res => {
          this.complaints = Array.isArray(res) ? res : (res?.complaints || []);
          this.applyClientFilter();
          this.loading = false;
        },
        error: err => { this.error = err?.message || 'خطأ غير متوقع'; this.loading = false; }
      });
      return;
    }
    this.applyClientFilter();
  }

  resetFilters() {
    this.q = '';
    this.selectedStatus = null;
    this.fromDate = null;
    this.toDate = null;
    this.applyFilters();
  }

  nextPage() { if (this.page < this.totalPages) this.page += 1; }
  prevPage() { if (this.page > 1) this.page -= 1; }
}
