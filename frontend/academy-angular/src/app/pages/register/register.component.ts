import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-register',
  template: `
  <section class="register-hero" dir="rtl">
    <div class="container">
      <h1 class="title">إنشاء حساب جديد</h1>
      <p class="subtitle">ابدأ رحلتك التعليمية اليوم مع نفس تجربة التصميم المتناسقة عبر المنصّة</p>
    </div>
  </section>

  <section class="register-wrap" dir="rtl">
    <div class="container">
      <form class="card" (ngSubmit)="submit()">
        <div *ngIf="error" class="alert error">{{ error }}</div>
        <div *ngIf="success" class="alert success">{{ success }}</div>
        <div class="grid">
          <label class="field">
            <span>الاسم الأول</span>
            <input type="text" [(ngModel)]="form.firstName" name="firstName" [disabled]="submitting" required />
          </label>
          <label class="field">
            <span>اسم العائلة</span>
            <input type="text" [(ngModel)]="form.lastName" name="lastName" [disabled]="submitting" required />
          </label>
          <label class="field">
            <span>البريد الإلكتروني</span>
            <input type="email" [(ngModel)]="form.email" name="email" [disabled]="submitting" required />
          </label>
          <label class="field">
            <span>رقم الجوال</span>
            <input type="tel" [(ngModel)]="form.phone" name="phone" [disabled]="submitting" />
          </label>
          <label class="field">
            <span>الدور (Role)</span>
            <input type="text" [(ngModel)]="form.role" name="role" [disabled]="submitting" placeholder="مثال: Student" />
          </label>
          <label class="field">
            <span>معرّف الأكاديمية (academyDataId)</span>
            <input type="text" [(ngModel)]="form.academyDataId" name="academyDataId" [disabled]="submitting" placeholder="GUID" />
          </label>
          <label class="field">
            <span>معرّف الفرع (branchCodeId)</span>
            <input type="text" [(ngModel)]="form.branchCodeId" name="branchCodeId" [disabled]="submitting" placeholder="GUID" />
          </label>
          <label class="field">
            <span>كلمة المرور</span>
            <input type="password" [(ngModel)]="form.password" name="password" [disabled]="submitting" required />
          </label>
          <label class="field">
            <span>تأكيد كلمة المرور</span>
            <input type="password" [(ngModel)]="form.confirm" name="confirm" [disabled]="submitting" required />
          </label>
        </div>
        <div class="actions">
          <button type="submit" class="primary" [disabled]="submitting">{{ submitting ? 'جارٍ التسجيل...' : 'سجّل الآن' }}</button>
          <a routerLink="/" class="ghost">العودة للرئيسية</a>
        </div>
      </form>
    </div>
  </section>
  `,
  styles: [`
  :host{display:block}
  .container{max-width:1200px;width:95%;margin-inline:auto}
  .register-hero{margin-inline:calc(50% - 50vw);width:100vw;background:#2f4756;color:#fff;padding:40px 0 46px;text-align:center}
  .register-hero .title{margin:0 0 8px;font-size:34px}
  .register-hero .subtitle{margin:0;opacity:.9}

  /* خلفية موحّدة اللون عبر الصفحة بالكامل (تكسر حدود الـ container العام) */
  .register-wrap{padding:40px 0 80px;background:#2f4756;margin-inline:calc(50% - 50vw);width:100vw}
  /* لوحة النموذج بدرجة أفتح قليلًا وشفافية خفيفة */
  .card{background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,.45);box-shadow:0 10px 24px rgba(0,0,0,.35);border-radius:18px;padding:24px;backdrop-filter:saturate(120%) blur(2px);color:#e8eef3}
  .alert{padding:10px;border-radius:8px;margin-bottom:12px}
  .alert.error{border:1px solid #fecaca;background:#fef2f2;color:#991b1b}
  .alert.success{border:1px solid #bbf7d0;background:#f0fdf4;color:#166534}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
  .field{display:flex;flex-direction:column;gap:8px}
  .field span{color:#e8eef3;font-weight:800}
  .field input{padding:12px 16px;border:1px solid rgba(255,255,255,.45);border-radius:20px;background:rgba(255,255,255,.06);outline:none;color:#eaf2f7}
  .field input::placeholder{color:rgba(255,255,255,.75)}
  .field input:focus{border-color:rgba(255,255,255,.8);box-shadow:0 0 0 3px rgba(255,255,255,.18)}
  .actions{display:flex;gap:12px;justify-content:flex-start;margin-top:16px}
  .primary{padding:12px 18px;border-radius:14px;border:none;background:linear-gradient(135deg,#0d6efd,#0b5ed7);color:#fff;font-weight:800;cursor:pointer}
  .primary:hover{filter:brightness(.98)}
  .ghost{padding:12px 16px;border-radius:12px;border:1px solid #b6c2cf;color:#0d6efd;background:#fff;text-decoration:none;font-weight:700}
  .ghost:hover{background:#f3f7ff}
  @media (max-width: 700px){
    .grid{grid-template-columns:1fr}
  }
  `]
})
export class RegisterComponent {
  form = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Student',
    academyDataId: environment.academyId || '',
    branchCodeId: '',
    password: '',
    confirm: ''
  };
  submitting = false;
  error: string | null = null;
  success: string | null = null;

  constructor(private api: ApiService, private router: Router, private auth: AuthService) {}

  submit(){
    this.error = null;
    this.success = null;
    if (!this.form.firstName || !this.form.lastName || !this.form.email || !this.form.password || !this.form.confirm) {
      this.error = 'يرجى ملء جميع الحقول المطلوبة.';
      return;
    }
    if (!this.form.academyDataId || !this.form.branchCodeId) {
      this.error = 'يرجى إدخال معرف الأكاديمية ومعرف الفرع (GUID).';
      return;
    }
    if (this.form.password !== this.form.confirm) {
      this.error = 'كلمتا المرور غير متطابقتين.';
      return;
    }
    this.submitting = true;
    // استخدم الحقول الشائعة في واجهات التسجيل (ASP.NET Identity وغيرها)
    const payload: any = {
      email: this.form.email,
      userName: this.form.email, // كثير من الـ APIs تتطلب userName
      password: this.form.password,
      confirmPassword: this.form.confirm,
      phoneNumber: this.form.phone,
      role: this.form.role,
      academyDataId: this.form.academyDataId,
      branchCodeId: this.form.branchCodeId
    };
    // يمكن إرسال الاسم الأول/الأخير إن كان الباك-إند يدعمهما، لن يضر غالبًا
    payload.firstName = this.form.firstName;
    payload.lastName = this.form.lastName;
    this.api.register(payload).subscribe({
      next: () => {
        this.success = 'تم إنشاء الحساب بنجاح. سيتم تسجيل الدخول تلقائيًا...';
        // بعض الـ APIs لا ترجع توكن في التسجيل، لذا نسجّل الدخول مباشرة
        this.api.login({ email: this.form.email, password: this.form.password }).subscribe({
          next: (resp) => {
            const token = this.extractToken(resp);
            if (token) {
              // Store via AuthService so header updates immediately
              this.auth.setToken(token);
            }
            this.router.navigateByUrl('/');
          },
          error: () => {
            // لو فشل تسجيل الدخول التلقائي، نوجّه المستخدم لصفحة الدخول
            this.router.navigateByUrl('/login');
          }
        });
      },
      error: (err) => {
        console.error('register error', err);
        // حاول استخراج رسائل التحقق التفصيلية من الخادم
        const serverMsg = this.extractServerErrors(err?.error) || this.extractServerErrors(err);
        this.error = serverMsg || 'فشل إنشاء الحساب. تحقق من البيانات أو جرّب بريدًا آخر.';
      },
      complete: () => {
        this.submitting = false;
      }
    });
  }

  private extractToken(resp: any): string | null {
    if (!resp) return null;
    return resp.token || resp.accessToken || resp.jwt || resp.idToken || resp?.data?.token || null;
  }

  private extractServerErrors(errBody: any): string | null {
    if (!errBody) return null;
    // حالات شائعة: { message }, { error: '...' }, { errors: { field: [..] } } أو modelState
    if (typeof errBody === 'string') return errBody;
    if (errBody.message) return errBody.message;
    if (errBody.error && typeof errBody.error === 'string') return errBody.error;
    const errors = errBody.errors || errBody.ModelState || errBody.modelState;
    if (errors && typeof errors === 'object') {
      const parts: string[] = [];
      for (const k of Object.keys(errors)) {
        const v = errors[k];
        if (Array.isArray(v)) parts.push(...v);
        else if (typeof v === 'string') parts.push(v);
      }
      if (parts.length) return parts.join(' | ');
    }
    return null;
  }
}
