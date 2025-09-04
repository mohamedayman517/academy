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

  get filteredCourses() {
    let list = [...this.courses];
    if (this.selectedCategory !== 'جميع الدورات') {
      list = list.filter(c => c.category === this.selectedCategory);
    }
    if (this.query.trim()) {
      const q = this.query.trim();
      list = list.filter(c => (c.title as string).includes(q) || (c.description as string).includes(q));
    }
    return list;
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
  }

  fetchCourses(): void {
    this.loading = true;
    this.error = null;
    // Primary source: ProgramsDetail. Fallbacks: ProgramsContentMaster -> ProgramsContentDetail
    this.api.getProgramsDetail().subscribe({
      next: (data) => {
        console.log('courses ProgramsDetail raw', data);
        const arr = Array.isArray(data) ? data : (data?.items || data?.data || data?.result || []);
        this.courses = arr.map((item: any) => ({
          id: item.id || item.programId || item.uid,
          title: item.title || item.name || item.programTitle || 'دورة بدون عنوان',
          description: item.description || item.summary || item.programDescription || '',
          durationWeeks: item.durationWeeks || item.duration || item.weeks || item.programWeeks || 0,
          students: item.students || item.enrolled || item.studentsCount || 0,
          price: item.price ?? item.programPrice ?? 0,
          rating: item.rating || item.stars || 0,
          level: item.level || item.skillLevel || 'غير محدد',
          category: item.category || item.categoryName || item.programCategory || 'غير مصنف',
          imageUrl: item.imageUrl || item.thumbnail || null,
        }));

        if (this.courses.length === 0) {
          // Fallback 1: ProgramsContentMaster
          this.api.getProgramsContentMaster().subscribe({
            next: (pcm) => {
              console.log('courses ProgramsContentMaster raw', pcm);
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
                // Fallback 2: ProgramsContentDetail
                this.api.getProgramsContentDetail().subscribe({
                  next: (pcd) => {
                    console.log('courses ProgramsContentDetail raw', pcd);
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
                  error: (err) => console.error('getProgramsContentDetail error', err),
                  complete: () => { this.loading = false; }
                });
                return;
              }
            },
            error: (err) => console.error('getProgramsContentMaster error', err),
            complete: () => { this.loading = false; }
          });
          return;
        }
      },
      error: (err) => {
        console.error('getProgramsDetail error', err);
        // Error-path fallback 1: ProgramsContentMaster
        this.api.getProgramsContentMaster().subscribe({
          next: (pcm) => {
            console.log('courses (error path) ProgramsContentMaster raw', pcm);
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
              // Error-path fallback 2: ProgramsContentDetail
              this.api.getProgramsContentDetail().subscribe({
                next: (pcd) => {
                  console.log('courses (error path) ProgramsContentDetail raw', pcd);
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
                complete: () => { this.loading = false; }
              });
              return;
            }
          },
          error: (e1) => { this.error = 'تعذر جلب الدورات.'; console.error('getProgramsContentMaster error', e1); },
          complete: () => { this.loading = false; }
        });
        return;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  getCourseImage(course: any): string {
    // Prefer direct image URL if API provides it; otherwise fallback to placeholder
    if (course?.imageUrl) return course.imageUrl;
    return 'assets/images/course_placeholder-DE1r9TwW.png';
  }
}
