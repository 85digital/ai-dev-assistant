
import { Component, ChangeDetectionStrategy, input, output, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DevRequest, Priority, RequestStatus, RequestType } from '../../models/request.model';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-request-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './request-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestListComponent {
  requests = input.required<DevRequest[]>();
  requestSelected = output<DevRequest>();

  // FIX: Injected ProjectService instead of creating a new instance to follow Angular's dependency injection pattern.
  projectService = inject(ProjectService);

  statusStyles = computed(() => {
    return (status: RequestStatus) => {
      switch (status) {
        case 'Done': return 'bg-green-500/10 text-green-400 ring-green-500/20';
        case 'In Review': return 'bg-purple-500/10 text-purple-400 ring-purple-500/20';
        case 'In Progress': return 'bg-sky-500/10 text-sky-400 ring-sky-500/20';
        case 'Generating Plan': return 'bg-amber-500/10 text-amber-400 ring-amber-500/20 animate-pulse';
        case 'Error': return 'bg-red-500/10 text-red-400 ring-red-500/20';
        default: return 'bg-slate-600/10 text-slate-400 ring-slate-500/20';
      }
    };
  });
  
  priorityStyles = computed(() => {
    return (priority: Priority) => {
       switch (priority) {
        case 'Critical': return 'text-red-400';
        case 'High': return 'text-amber-400';
        case 'Medium': return 'text-sky-400';
        case 'Low': return 'text-slate-400';
        default: return 'text-slate-500';
       }
    };
  });
  
  getProjectName(id: string) {
    return this.projectService.getProjectName(id);
  }

  selectRequest(request: DevRequest) {
    this.requestSelected.emit(request);
  }
}
