import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-api-test',
  templateUrl: './api-test.component.html',
  styleUrls: ['./api-test.component.css']
})
export class ApiTestComponent implements OnInit {
  testResults: any[] = [];
  isLoading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.runBasicTests();
  }

  async runBasicTests() {
    this.isLoading = true;
    this.testResults = [];

    // Test Academy Data
    await this.testEndpoint('Academy Data', () => this.apiService.getAcademyData());
    
    // Test Academy Courses
    await this.testEndpoint('Academy Courses', () => this.apiService.getAcademyCourses());
    
    // Test Branches Data
    await this.testEndpoint('Branches Data', () => this.apiService.getBranchesData());
    
    // Test City Codes
    await this.testEndpoint('City Codes', () => this.apiService.getCityCodes());
    
    // Test Country Codes
    await this.testEndpoint('Country Codes', () => this.apiService.getCountryCodes());
    
    // Test Governorate Codes
    await this.testEndpoint('Governorate Codes', () => this.apiService.getGovernorateCodes());
    
    // Test Student Data
    await this.testEndpoint('Student Data', () => this.apiService.getStudentData());
    
    // Test Teacher Data
    await this.testEndpoint('Teacher Data', () => this.apiService.getTeacherData());
    
    // Test Programs Detail
    await this.testEndpoint('Programs Detail', () => this.apiService.getProgramsDetail());
    
    // Test Projects Master
    await this.testEndpoint('Projects Master', () => this.apiService.getProjectsMaster());

    this.isLoading = false;
  }

  private async testEndpoint(name: string, apiCall: () => any) {
    try {
      const startTime = Date.now();
      const response = await apiCall().toPromise();
      const endTime = Date.now();
      
      this.testResults.push({
        name,
        status: 'success',
        responseTime: endTime - startTime,
        dataCount: Array.isArray(response) ? response.length : 'N/A',
        message: 'تم الاتصال بنجاح'
      });
    } catch (error: any) {
      this.testResults.push({
        name,
        status: 'error',
        responseTime: 'N/A',
        dataCount: 'N/A',
        message: error.message || 'خطأ في الاتصال'
      });
    }
  }

  getStatusClass(status: string): string {
    return status === 'success' ? 'success' : 'error';
  }

  getSuccessCount(): number {
    return this.testResults.filter(result => result.status === 'success').length;
  }

  getErrorCount(): number {
    return this.testResults.filter(result => result.status === 'error').length;
  }
}