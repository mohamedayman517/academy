import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-branches',
  templateUrl: './branches.component.html',
  styleUrls: ['./branches.component.css']
})
export class BranchesComponent implements OnInit {
  loading = false;
  error: string | null = null;
  branches: any[] = [];
  clases: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchBranches();
    this.fetchClases();
  }

  fetchBranches(): void {
    this.loading = true;
    this.error = null;
    const academyId = (environment.academyId || '').trim();
    if (!academyId) {
      this.loading = false;
      this.error = 'لم يتم إعداد معرف الأكاديمية. يرجى ضبط environment.academyId ثم إعادة المحاولة.';
      console.error('Branches requires environment.academyId');
      return;
    }

    this.api.getBranchesDataByAcademy(academyId).subscribe({
      next: (data) => {
        console.log('branches raw response (by academy)', data);
        const arr = Array.isArray(data) ? data : (data?.items || data?.data || data?.result || []);
        let mapped = arr.map((b: any) => ({
          id: b.id || b.branchId || b.uid,
          name: (b.name || b.branchName || b.BranchNameL1 || b.branchNameL1 || b.title || b.Title || '').toString().trim() || 'فرع بدون اسم',
          address: b.address || b.location || '',
          phone: b.phone || b.mobile || '',
          city: b.city || b.cityName || '',
          governorate: b.governorate || b.governorateName || '',
          imageUrl: b.imageUrl || null,
        }));
        // Fallback: if academy returns empty, try fetching all branches
        if (!mapped.length) {
          console.warn('No branches for academyId:', academyId, '— falling back to all branches');
          this.api.getBranchesData().subscribe({
            next: (all) => {
              console.log('branches raw response (all)', all);
              const allArr = Array.isArray(all) ? all : (all?.items || all?.data || all?.result || []);
              this.branches = allArr.map((b: any) => ({
                id: b.id || b.branchId || b.uid,
                name: (b.name || b.branchName || b.BranchNameL1 || b.branchNameL1 || b.title || b.Title || '').toString().trim() || 'فرع بدون اسم',
                address: b.address || b.location || '',
                phone: b.phone || b.mobile || '',
                city: b.city || b.cityName || '',
                governorate: b.governorate || b.governorateName || '',
                imageUrl: b.imageUrl || null,
              }));
            },
            error: (err) => {
              console.error('getBranches (all) error', err);
            },
            complete: () => {
              this.loading = false;
            }
          });
          return;
        }
        this.branches = mapped;
      },
      error: (err) => {
        console.error('getBranches (by academy) error', err);
        // Fallback for 404/missing route: fetch all branches
        if (err?.status === 404) {
          console.warn('Endpoint /api/BranchData/by-academy/{id} not found. Falling back to /api/BranchData');
          this.api.getBranchesData().subscribe({
            next: (all) => {
              console.log('branches raw response (all via error fallback)', all);
              const allArr = Array.isArray(all) ? all : (all?.items || all?.data || all?.result || []);
              this.branches = allArr.map((b: any) => ({
                id: b.id || b.branchId || b.uid,
                name: (b.name || b.branchName || b.BranchNameL1 || b.branchNameL1 || b.title || b.Title || '').toString().trim() || 'فرع بدون اسم',
                address: b.address || b.location || '',
                phone: b.phone || b.mobile || '',
                city: b.city || b.cityName || '',
                governorate: b.governorate || b.governorateName || '',
                imageUrl: b.imageUrl || null,
              }));
            },
            error: (e2) => {
              this.error = 'تعذر جلب الفروع. الرجاء المحاولة لاحقاً.';
              console.error('getBranches (all) error', e2);
            },
            complete: () => { this.loading = false; }
          });
          return;
        }
        this.error = 'تعذر جلب الفروع. الرجاء المحاولة لاحقاً.';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  fetchClases(): void {
    const academyId = (environment.academyId || '').trim();
    if (!academyId) {
      console.warn('fetchClases skipped: missing environment.academyId');
      return;
    }
    this.loading = true;
    this.error = null;
    this.api.getAcademyClaseMaster().subscribe({
      next: (data) => {
        console.log('clase master raw', data);
        const arr = Array.isArray(data) ? data : (data?.items || data?.data || data?.result || []);
        const source = Array.isArray(arr) ? arr : [];
        let normalized = source.filter((m: any) => {
          const aid = m.AcademyDataId || m.academyDataId || m.academyId;
          return academyId ? aid === academyId : true;
        }).map((m: any) => ({
          id: m.id || m.Id || m.uid,
          title: m.ClaseNameL1 || m.claseNameL1 || m.ClaseNameL2 || m.claseNameL2 || 'قاعة بدون اسم',
          address: m.ClaseAddress || m.claseAddress || '',
          location: m.Location || m.location || '',
          ownerMobil: m.OwnerMobil || m.ownerMobil || '',
          email: m.EmailClase || m.emailClase || '',
          branchId: m.BranchesDataId || m.branchesDataId || null,
        }));
        // If nothing matched academyId, show unfiltered list to aid debugging/visibility
        if (!normalized.length && source.length) {
          console.warn('No clases matched academyId. Showing unfiltered clases list.');
          normalized = source.map((m: any) => ({
            id: m.id || m.Id || m.uid,
            title: m.ClaseNameL1 || m.claseNameL1 || m.ClaseNameL2 || m.claseNameL2 || 'قاعة بدون اسم',
            address: m.ClaseAddress || m.claseAddress || '',
            location: m.Location || m.location || '',
            ownerMobil: m.OwnerMobil || m.ownerMobil || '',
            email: m.EmailClase || m.emailClase || '',
            branchId: m.BranchesDataId || m.branchesDataId || null,
          }));
        }
        this.clases = normalized;
      },
      error: (err) => {
        console.error('getAcademyClaseMaster error', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
