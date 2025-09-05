import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-video-view',
  template: `
    <section class="container">
      <h1>مشاهدة الفيديو</h1>
      <div>المعرف: {{ id || '—' }}</div>

      <div *ngIf="loading">جاري التحميل...</div>
      <div *ngIf="error" class="error">حدث خطأ: {{ error }}</div>

      <ng-container *ngIf="!loading && !error">
        <div *ngIf="item; else notFound">
          <h2>{{ item?.Title || item?.Name || 'فيديو' }}</h2>

          <div *ngIf="videoUrl; else noVideo">
            <video [src]="videoUrl" controls style="width:100%;max-width:900px;border-radius:8px"></video>
          </div>
          <ng-template #noVideo>
            <p>لا يوجد رابط فيديو معروف في البيانات. عرض البيانات:</p>
            <pre class="json">{{ item | json }}</pre>
          </ng-template>
        </div>
        <ng-template #notFound>
          <div>لا توجد بيانات للفيديو.</div>
        </ng-template>
      </ng-container>
    </section>
  `,
  styles: [`
    .container{padding:24px}
    .error{color:#b00020}
    .json{background:#fafafa;padding:8px;border-radius:6px;max-height:300px;overflow:auto}
  `]
})
export class VideoViewComponent implements OnInit, OnDestroy {
  id: string | null = null;
  item: any = null;
  loading = false;
  error: string | null = null;
  videoUrl: string | null = null; // object URL or direct URL

  constructor(private route: ActivatedRoute, private api: ApiService){}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.fetch(this.id);
    }
  }

  ngOnDestroy(): void {
    if (this.videoUrl && this.videoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.videoUrl);
    }
  }

  fetch(id: string) {
    this.loading = true;
    this.error = null;
    this.api.getProgramsContentDetailById(id).subscribe({
      next: res => {
        this.item = res || null;
        this.loading = false;
        this.resolveVideo(this.item);
      },
      error: err => {
        this.error = err?.message || 'خطأ غير متوقع';
        this.loading = false;
      }
    });
  }

  private resolveVideo(item: any) {
    // Try common field names for a URL coming from API
    const direct = item?.VideoUrl || item?.Url || item?.MediaUrl || null;
    if (direct) {
      this.videoUrl = direct;
      return;
    }
    // If the API stores a blob/file id to fetch, try known endpoints via ApiService
    // Example keys (adjust as your backend dictates): 'ScientificMaterialFile' or similar
    // Here we attempt to fetch 'material' if present
    if (this.id) {
      try {
        this.api.getProgramsContentDetailMaterial(this.id).subscribe({
          next: blob => {
            const url = URL.createObjectURL(blob);
            this.videoUrl = url;
          },
          error: _ => {
            // keep JSON fallback
          }
        });
      } catch {
        // ignore
      }
    }
  }
}
