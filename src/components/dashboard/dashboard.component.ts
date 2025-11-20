
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestListComponent } from '../request-list/request-list.component';
import { RequestFormComponent } from '../request-form/request-form.component';
import { RequestDetailComponent } from '../request-detail/request-detail.component';
import { GithubConnectComponent } from '../github-connect/github-connect.component';
import { RequestService } from '../../services/request.service';
import { AuthService } from '../../services/auth.service';
import { GithubService } from '../../services/github.service';
import { NewRequest, DevRequest } from '../../models/request.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RequestListComponent, RequestFormComponent, RequestDetailComponent, GithubConnectComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  requestService = inject(RequestService);
  authService = inject(AuthService);
  githubService = inject(GithubService);
  
  showRequestForm = signal(false);
  showGithubConnect = signal(false);
  selectedRequest = signal<DevRequest | null>(null);

  requests = this.requestService.requests;
  user = this.authService.user;

  onNewRequest() {
    this.showRequestForm.set(true);
  }

  onFormClose() {
    this.showRequestForm.set(false);
  }

  async onFormSubmit(newRequest: NewRequest) {
    this.showRequestForm.set(false);
    await this.requestService.addRequest(newRequest);
  }

  onSelectRequest(request: DevRequest) {
    this.selectedRequest.set(request);
  }

  onDetailClose() {
    this.selectedRequest.set(null);
  }
  
  logout() {
    this.authService.logout();
  }
  
  onGithubConnectClose() {
    this.showGithubConnect.set(false);
  }

  onDisconnectGithub() {
    this.githubService.disconnect();
  }
}
