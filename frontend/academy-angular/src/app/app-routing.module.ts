import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { ProgramsComponent } from './pages/programs/programs.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ApiTestComponent } from './components/api-test/api-test.component';
import { RegisterComponent } from './pages/register/register.component';
import { BranchesComponent } from './pages/branches/branches.component';
import { CareersComponent } from './pages/careers/careers.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { ApiHealthComponent } from './pages/api-health/api-health.component';
import { ComplaintsWrapperComponent } from './pages/complaints-wrapper/complaints-wrapper.component';
import { ComplaintsComponent } from './pages/complaints/complaints.component';
import { ContentUploadComponent } from './pages/content-upload/content-upload.component';
import { ProgramDetailsViewComponent } from './pages/program-details-view/program-details-view.component';
import { ProjectDetailsViewComponent } from './pages/project-details-view/project-details-view.component';
import { VideoGalleryComponent } from './pages/video-gallery/video-gallery.component';
import { VideoViewComponent } from './pages/video-view/video-view.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'programs', component: ProgramsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'api-test', component: ApiTestComponent },
  { path: 'login', component: LoginComponent },
  { path: 'branches', component: BranchesComponent },
  { path: 'careers', component: CareersComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'api-health', component: ApiHealthComponent },
  {
    path: 'complaints',
    component: ComplaintsWrapperComponent,
    children: [
      { path: '', component: ComplaintsComponent }
    ]
  },
  { path: 'upload', component: ContentUploadComponent },
  { path: 'programs/:id', component: ProgramDetailsViewComponent },
  { path: 'projects/:id', component: ProjectDetailsViewComponent },
  { path: 'videos', component: VideoGalleryComponent },
  { path: 'video/:id', component: VideoViewComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
