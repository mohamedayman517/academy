import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-programs',
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.css']
})
export class ProgramsComponent implements OnInit {
  loading = false;
  error: string | null = null;
  programs: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchPrograms();
  }

  private fetchPrograms(): void {
    this.loading = true;
    this.error = null;
    this.api.getProgramsDetail().subscribe({
      next: (res) => {
        console.log('programs raw response', res);
        const arr = Array.isArray(res)
          ? res
          : (res?.items || res?.data || res?.result || res?.programs || []);
        this.programs = (Array.isArray(arr) ? arr : []).map((p: any) => ({
          id: p.id || p.programId || p.uid,
          title: p.programNameL1 || p.programNameL2 || p.title || p.name || p.programName || p.programTitle || 'برنامج بدون عنوان',
          description: p.description || p.summary || p.programDescription || '',
          level: p.level || p.skillLevel || 'غير محدد',
          imageUrl: p.imageUrl || p.thumbnail || null,
        }));

        // Fallback: if ProgramsDetail yields no items, use ProgramsContentMaster
        if (!this.programs.length) {
          this.api.getProgramsContentMaster().subscribe({
            next: (pcm) => {
              console.log('programs fallback ProgramsContentMaster raw', pcm);
              const arr2 = Array.isArray(pcm) ? pcm : (pcm?.items || pcm?.data || pcm?.result || []);
              this.programs = (Array.isArray(arr2) ? arr2 : []).map((x: any) => ({
                id: x.id || x.masterId || x.contentId || x.uid,
                title: x.sessionNameL1 || x.sessionNameL2 || x.title || 'برنامج/جلسة',
                description: x.description || '',
                level: x.level || 'غير محدد',
                imageUrl: x.imageUrl || null,
              }));
            },
            error: (err) => console.error('getProgramsContentMaster error', err),
            complete: () => { this.loading = false; }
          });
          return;
        }
      },
      error: (err) => {
        console.error('getProgramsDetail error', err);
        // Try fallback if unauthorized or any failure
        this.api.getProgramsContentMaster().subscribe({
          next: (pcm) => {
            console.log('programs fallback (error path) ProgramsContentMaster raw', pcm);
            const arr2 = Array.isArray(pcm) ? pcm : (pcm?.items || pcm?.data || pcm?.result || []);
            this.programs = (Array.isArray(arr2) ? arr2 : []).map((x: any) => ({
              id: x.id || x.masterId || x.contentId || x.uid,
              title: x.sessionNameL1 || x.sessionNameL2 || x.title || 'برنامج/جلسة',
              description: x.description || '',
              level: x.level || 'غير محدد',
              imageUrl: x.imageUrl || null,
            }));
          },
          error: (e2) => {
            this.error = 'تعذر جلب البرامج.';
            console.error('ProgramsContentMaster fallback error', e2);
          },
          complete: () => { this.loading = false; }
        });
        return;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
