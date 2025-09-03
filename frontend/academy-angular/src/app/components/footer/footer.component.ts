import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  template: `
  <footer class="site-footer" dir="rtl">
    <div class="container top">
      <div class="col about">
        <div class="brand">
          <img src="/assets/images/academy_logo-D0oHkb2u.png" alt="شعار الأكاديمية" />
        </div>
        <p class="desc">{{ description || 'أكاديمية الإبداع هي منصة تعليمية رائدة تهدف إلى تطوير المهارات وتعزيز القدرات من خلال برامج تدريبية متخصصة ومعتمدة.' }}</p>
        <div class="stats">
          <div class="stat"><strong>{{ studentsCount || '50,000+' }}</strong><span>طالب مسجل</span></div>
          <div class="stat"><strong>{{ coursesCount || '300+' }}</strong><span>دورة تدريبية</span></div>
          <div class="stat"><strong>{{ certificatesCount || '1,000+' }}</strong><span>شهادة معتمدة</span></div>
        </div>
        <ul class="contact">
          <li>
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M6.6 10.8c1.5 3 3.6 5.1 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1.3.5 2.7.8 4.1.8.7 0 1.3.6 1.3 1.3v3.5c0 .7-.6 1.3-1.3 1.3C9.7 22 2 14.3 2 4.3 2 3.6 2.6 3 3.3 3H6.8c.7 0 1.3.6 1.3 1.3 0 1.4.3 2.8.8 4.1.1.4 0 .9-.3 1.2L6.6 10.8z" fill="#0f1720"/></svg>
            <span>{{ phone || '+966 11 123 4567' }}</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2l8 6 8-6" fill="none" stroke="#0f1720" stroke-width="1.6"/></svg>
            <span>{{ email || 'info\u0040academy-creativity.com' }}</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2C7 2 3 6 3 11c0 7 9 11 9 11s9-4 9-11c0-5-4-9-9-9zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" fill="#0f1720"/></svg>
            <span>{{ address || 'الرياض، المملكة العربية السعودية' }}</span>
          </li>
        </ul>
      </div>

      <div class="col">
        <h4>الشركة</h4>
        <ul>
          <li><a href="#">من نحن</a></li>
          <li><a href="#">فريق العمل</a></li>
          <li><a href="#">الشركاء</a></li>
          <li><a routerLink="/careers">الوظائف</a></li>
          <li><a href="#">الأخبار</a></li>
        </ul>
      </div>

      <div class="col">
        <h4>الخدمات</h4>
        <ul>
          <li><a href="#">الشهادات المعتمدة</a></li>
          <li><a href="#">التدريب المؤسسي</a></li>
          <li><a href="#">الاستشارات التعليمية</a></li>
          <li><a href="#">المنح الدراسية</a></li>
          <li><a href="#">الدعم الفني</a></li>
        </ul>
      </div>

      <div class="col">
        <h4>الدورات والبرامج</h4>
        <ul>
          <li><a href="#">التكنولوجيا</a></li>
          <li><a href="#">الأعمال وريادة</a></li>
          <li><a href="#">التصميم والإبداع</a></li>
          <li><a href="#">اللغات</a></li>
          <li><a href="#">تطوير الذات</a></li>
        </ul>
        <h4 class="mt">المساعدة</h4>
        <ul>
          <li><a href="#">مركز المساعدة</a></li>
          <li><a href="#">الأسئلة الشائعة</a></li>
          <li><a href="#">سياسة الخصوصية</a></li>
          <li><a href="#">شروط الاستخدام</a></li>
          <li><a routerLink="/contact">اتصل بنا</a></li>
        </ul>
      </div>
    </div>

    <div class="container bottom">
      <div class="copy">© {{year}} أكاديمية الإبداع، جميع الحقوق محفوظة</div>
      <div class="social">
        <a aria-label="Twitter" href="#">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.2 1.7-2.1-.7.5-1.6.8-2.5 1-1.4-1.5-3.7-1.6-5.1-.1-1 1-1.3 2.4-.9 3.7-3.1-.2-5.9-1.6-7.8-3.9-1 1.8-.5 4.1 1.2 5.2-.6 0-1.2-.2-1.7-.5 0 1.9 1.3 3.6 3.2 4-.6.2-1.3.2-1.9.1.5 1.6 2 2.7 3.7 2.7-1.6 1.2-3.6 1.9-5.6 1.9H2c2 1.3 4.4 2 6.9 2 8.3 0 12.9-6.9 12.9-12.9v-.6c.9-.6 1.6-1.3 2.2-2.2z" fill="#0f1720"/></svg>
        </a>
        <a aria-label="Facebook" href="#">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M13 3h4v4h-4v4h4v10h-4v-6h-3v-4h3V7a4 4 0 0 1 4-4z" fill="#0f1720"/></svg>
        </a>
        <a aria-label="Instagram" href="#">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="#0f1720"/></svg>
        </a>
        <a aria-label="LinkedIn" href="#">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3 8h3v13H3zM10 8h3v2h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.9 2.1 3.9 4.8V21h-3v-6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H10V8z" fill="#0f1720"/></svg>
        </a>
      </div>
    </div>
  </footer>
  `,
  styles: [`
    :host{display:block}
    .site-footer{background:#fff;border-top:1px solid #e5eaf0;color:#0f1720}
    .container{max-width:1200px;width:95%;margin:0 auto}
    .top{display:grid;grid-template-columns:2fr 1fr 1fr 1.2fr;gap:28px;padding:28px 0}
    .brand img{width:56px;height:auto}
    .about .desc{margin:12px 0 14px;color:#4b5563}
    .stats{display:flex;gap:16px;flex-wrap:wrap;margin:10px 0 14px}
    .stat{display:flex;flex-direction:column}
    .stat strong{font-size:18px}
    .stat span{color:#6b7280}
    .contact{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;color:#1f2937}
    .contact li{display:flex;align-items:center;gap:8px}

    .col h4{margin:6px 0 10px;font-size:16px}
    .col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
    .col a{color:#374151;text-decoration:none}
    .col a:hover{color:#0d6efd}
    .col .mt{margin-top:16px}

    .bottom{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #e5eaf0;padding:12px 0}
    .copy{color:#6b7280}
    .social{display:flex;gap:12px}
    .social a{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:1px solid #e5eaf0;border-radius:8px}

    @media (max-width: 900px){
      .top{grid-template-columns:1fr 1fr}
    }
    @media (max-width: 600px){
      .top{grid-template-columns:1fr}
    }
  `]
})
export class FooterComponent implements OnInit {
  year = new Date().getFullYear();

  // Dynamic fields with sensible fallbacks
  description = '';
  phone = '';
  email = '';
  address = '';
  studentsCount: string | number | undefined;
  coursesCount: string | number | undefined;
  certificatesCount: string | number | undefined;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    const academyId = (environment.academyId || '').trim();
    const isGuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/.test(academyId);
    const source$ = isGuid
      ? this.api.getAcademyDataById(academyId)
      : this.api.getAcademyData();

    source$.subscribe({
      next: (data) => {
        const item = Array.isArray(data) ? (data[0] ?? {}) : (data || {});

        // Try common field names safely
        this.description = item.description || item.about || '';
        this.phone = item.phone || item.mobile || item.contactPhone || '';
        this.email = item.email || item.contactEmail || '';
        this.address = item.address || item.location || '';

        // Stats (if available)
        this.studentsCount = item.studentsCount || item.students || item.stats?.students;
        this.coursesCount = item.coursesCount || item.courses || item.stats?.courses;
        this.certificatesCount = item.certificatesCount || item.certificates || item.stats?.certificates;
      },
      error: () => {
        // keep fallbacks silently
      }
    });
  }
}
