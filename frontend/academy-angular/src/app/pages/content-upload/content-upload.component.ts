import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-content-upload',
  template: `
    <section class="container">
      <div class="header">
        <h1>رفع المحتوى</h1>
        <p>صور / فيديو / ملفات</p>
      </div>

      <div class="upload-card">
        <form (ngSubmit)="submit()" #f="ngForm" class="form" novalidate>
          <div class="grid">
            <label class="field">
              <span class="label">العنوان <b>*</b></span>
              <input class="input" type="text" name="Title" [(ngModel)]="model.Title" required placeholder="اكتب عنوان المحتوى"/>
            </label>

            <label class="field field-col">
              <span class="label">الوصف</span>
              <textarea class="textarea" name="Description" [(ngModel)]="model.Description" rows="5" placeholder="أضف وصفاً مختصراً..."></textarea>
            </label>

            <div class="field field-col">
              <span class="label">الملف</span>
              <div class="dropzone" (click)="fileInput.click()">
                <div class="dz-icon" aria-hidden="true">📎</div>
                <div class="dz-text">
                  <div class="dz-title">اسحب الملف هنا أو اضغط للاختيار</div>
                  <div class="dz-sub">الامتدادات المسموحة: أي ملف عام (بحسب الإعدادات)</div>
                </div>
                <input #fileInput type="file" (change)="onFile($event)" hidden />
              </div>
              <div class="preview" *ngIf="file">
                <div class="file-pill">
                  <span class="name">{{ file?.name }}</span>
                  <span class="size">{{ (file?.size || 0) / 1024 | number:'1.0-0' }} KB</span>
                  <button type="button" class="remove" (click)="file=null">إزالة</button>
                </div>
              </div>
            </div>
          </div>

          <div class="actions">
            <button class="btn btn-primary" type="submit" [disabled]="loading || !f.form.valid">
              {{ loading ? 'جاري الرفع...' : 'رفع' }}
            </button>
            <button class="btn btn-secondary" type="button" (click)="resetForm(f)">إلغاء</button>
          </div>

          <div *ngIf="success" class="alert success">تم الرفع بنجاح</div>
          <div *ngIf="error" class="alert error">فشل الرفع: {{ error }}</div>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .container{padding:24px;max-width:920px}
    .header{margin: 6px 0 16px}
    .header h1{margin:0 0 6px 0}
    .upload-card{background:#fff;border:1px solid var(--border);border-radius:14px;box-shadow: var(--shadow);padding:18px}

    .form{display:block}
    .grid{display:grid;grid-template-columns:1fr;gap:14px}
    .field{display:grid;gap:8px}
    .field-col{grid-column:1/-1}
    .label{color:#34495e;font-weight:600}
    .input,.textarea{width:100%;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;font-size:14px;outline:none;transition:box-shadow .2s,border-color .2s}
    .input:focus,.textarea:focus{border-color: var(--primary);box-shadow:0 0 0 3px rgba(42,118,210,.12)}

    .dropzone{display:flex;align-items:center;gap:12px;border:1.5px dashed var(--border);background:#f9fbff;border-radius:12px;padding:16px;cursor:pointer}
    .dropzone:hover{border-color: var(--primary)}
    .dz-icon{font-size:22px}
    .dz-title{font-weight:600}
    .dz-sub{color:#5f6c72;font-size:12px}

    .preview{margin-top:10px}
    .file-pill{display:inline-flex;gap:8px;align-items:center;background:#eef5ff;border:1px solid #d6e6ff;color:#2a4a7b;padding:6px 10px;border-radius:999px}
    .file-pill .size{opacity:.8;font-size:12px}
    .file-pill .remove{border:none;background:transparent;color:#b00020;cursor:pointer}

    .actions{display:flex;gap:10px;justify-content:flex-start;margin-top:14px}
    .btn{border:none;border-radius:10px;padding:10px 16px;cursor:pointer;font-weight:600}
    .btn-primary{background: var(--primary);color:#fff}
    .btn-primary:disabled{opacity:.6;cursor:not-allowed}
    .btn-secondary{background:#f0f2f5}

    .alert{margin-top:12px;padding:10px 12px;border-radius:8px}
    .alert.success{background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20}
    .alert.error{background:#fdecea;border:1px solid #f5c6cb;color:#842029}

    @media (min-width: 900px){
      .grid{grid-template-columns:1fr 1fr}
    }
  `]
})
export class ContentUploadComponent {
  model: any = { Title: '', Description: '' };
  file: File | null = null;
  loading = false;
  success = false;
  error: string | null = null;

  constructor(private api: ApiService) {}

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length) {
      this.file = input.files[0];
    } else {
      this.file = null;
    }
  }

  submit() {
    this.loading = true;
    this.success = false;
    this.error = null;
    const payload: any = {
      Title: this.model.Title,
      Description: this.model.Description,
    };
    // ApiService.createEduContactResult supports file via key 'Attachment'
    if (this.file) {
      payload.Attachment = this.file;
    }
    this.api.createEduContactResult(payload).subscribe({
      next: _ => {
        this.loading = false;
        this.success = true;
      },
      error: err => {
        this.loading = false;
        this.error = err?.message || 'خطأ غير متوقع';
      }
    });
  }

  resetForm(f: any){
    this.model = { Title: '', Description: '' };
    this.file = null;
    this.success = false;
    this.error = null;
    if (f?.resetForm) f.resetForm();
  }
}
