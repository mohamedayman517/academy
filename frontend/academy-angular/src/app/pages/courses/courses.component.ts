import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  loading = false;
  error: string | null = null;
  view: 'grid' | 'list' = 'grid';
  categories = ['جميع الدورات','التكنولوجيا','الأعمال','التصميم','اللغات','تطوير الذات'];
  selectedCategory = 'جميع الدورات';
  query = '';
  courses: any[] = [];
  // pagination
  page = 1;
  pageSize = 12;

  get total(): number { return this.filteredCourses.length; }
  get totalPages(): number { return Math.max(1, Math.ceil(this.total / this.pageSize)); }

  get filteredCourses() {
    let list = [...this.courses];
    if (this.selectedCategory !== 'جميع الدورات') {
      list = list.filter(c => (c.category || '').includes(this.selectedCategory));
    }
    if (this.query.trim()) {
      const q = this.query.trim();
      list = list.filter(c =>
        (c.title || '').toLowerCase().includes(q.toLowerCase()) ||
        (c.description || '').toLowerCase().includes(q.toLowerCase())
      );
    }
    return list;
  }

  get pagedCourses() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredCourses.slice(start, start + this.pageSize);
  }

  constructor(private api: ApiService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.query = params.q || '';
    });
    this.fetchCourses();
  }

  onSearch(): void {
    const q = (this.query || '').trim();
    // Update current route's query params so the URL is shareable and stateful
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: q || null }, // null removes the param when empty
      queryParamsHandling: 'merge'
    });
    this.page = 1;
  }

  fetchCourses(): void {
    this.loading = true;
    this.error = null;
    // Primary source now: AcademyClaseDetail (as requested)
    this.api.getAcademyClaseDetail().subscribe({
      next: (data) => {
        const arr = Array.isArray(data) ? data : (data?.items || data?.data || data?.result || data?.details || data?.courses || []);
        this.courses = arr.map((item: any) => ({
          id: item.id || item.Id || item.detailId || item.uid,
          title: item.title || item.Title || item.sessionNameL1 || 'دورة بدون عنوان',
          description: item.description || item.Description || '',
          durationWeeks: item.durationWeeks || item.duration || item.weeks || 0,
          students: item.students || item.enrolled || item.studentsCount || 0,
          price: item.price ?? 0,
          rating: item.rating || 0,
          level: item.level || 'غير محدد',
          category: item.category || item.categoryName || 'غير مصنف',
          imageUrl: item.imageUrl || item.ImageUrl || null,
        }));

        // If no courses, fallback to ProgramsContentMaster then ProgramsContentDetail
        if (this.courses.length === 0) {
          this.api.getProgramsContentMaster().subscribe({
            next: (pcm) => {
              const arr1 = Array.isArray(pcm) ? pcm : (pcm?.items || pcm?.data || pcm?.result || []);
              this.courses = arr1.map((x: any) => ({
                id: x.id || x.contentId || x.masterId || x.uid,
                title: x.sessionNameL1 || x.title || 'جلسة بدون عنوان',
                description: x.description || '',
                durationWeeks: 0,
                students: 0,
                price: 0,
                rating: 0,
                level: 'غير محدد',
                category: 'جلسات',
                imageUrl: x.imageUrl || null,
              }));

              if (this.courses.length === 0) {
                this.api.getProgramsContentDetail().subscribe({
                  next: (pcd) => {
                    const arr2 = Array.isArray(pcd) ? pcd : (pcd?.items || pcd?.data || pcd?.result || []);
                    this.courses = arr2.map((x: any) => ({
                      id: x.id || x.detailId || x.uid,
                      title: x.title || x.sessionNameL1 || 'محتوى بدون عنوان',
                      description: x.description || '',
                      durationWeeks: 0,
                      students: 0,
                      price: 0,
                      rating: 0,
                      level: 'غير محدد',
                      category: 'محتوى',
                      imageUrl: x.imageUrl || null,
                    }));
                  },
                  error: (e2) => { this.error = 'تعذر جلب الدورات.'; console.error('getProgramsContentDetail error', e2); },
                  complete: () => { this.loading = false; this.page = 1; }
                });
                return;
              }
            },
            error: (e1) => { this.error = 'تعذر جلب الدورات.'; console.error('getProgramsContentMaster error', e1); },
            complete: () => { this.loading = false; this.page = 1; }
          });
          return;
        }
      },
      error: (err) => {
        console.error('getAcademyClaseDetail error', err);
        this.error = 'تعذر جلب الدورات.';
      },
      complete: () => {
        this.loading = false;
        this.page = 1; // reset to first page on new data
      }
    });
  }

  getCourseImage(course: any): string {
    if (course?.imageUrl) return course.imageUrl;
    const id = course?.id || course?.Id;
    if (id) return `${environment.apiBaseUrl}/api/AcademyClaseDetail/${id}/image`;
    return 'assets/images/course_placeholder-DE1r9TwW.png';
  }

  nextPage() {
    if (this.page < this.totalPages) this.page += 1;
  }

  prevPage() {
    if (this.page > 1) this.page -= 1;
  }
}
