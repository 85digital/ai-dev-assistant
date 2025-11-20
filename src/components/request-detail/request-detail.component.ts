import { Component, ChangeDetectionStrategy, input, output, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DevRequest, Priority, RequestStatus } from '../../models/request.model';
import { ProjectService } from '../../services/project.service';
import { RequestService } from '../../services/request.service';

@Component({
  selector: 'app-request-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './request-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestDetailComponent {
  request = input.required<DevRequest>();
  detailClose = output<void>();

  projectService = inject(ProjectService);
  requestService = inject(RequestService);

  copyState = signal<'idle' | 'copied'>('idle');

  projectName = computed(() => this.projectService.getProjectName(this.request().projectId));
  
  priorityStyles = computed(() => {
    const p = this.request().priority;
    switch (p) {
      case 'Critical': return 'text-red-400 bg-red-500/10';
      case 'High': return 'text-amber-400 bg-amber-500/10';
      case 'Medium': return 'text-sky-400 bg-sky-500/10';
      case 'Low': return 'text-slate-400 bg-slate-400/10';
      default: return 'text-slate-500 bg-slate-500/10';
    }
  });

  statusStyles = computed(() => {
    const s = this.request().status;
    switch (s) {
      case 'Done': return 'bg-green-500/10 text-green-400 ring-green-500/20';
      case 'In Review': return 'bg-purple-500/10 text-purple-400 ring-purple-500/20';
      case 'In Progress': return 'bg-sky-500/10 text-sky-400 ring-sky-500/20';
      case 'Generating Plan': return 'bg-amber-500/10 text-amber-400 ring-amber-500/20 animate-pulse';
      case 'Error': return 'bg-red-500/10 text-red-400 ring-red-500/20';
      default: return 'bg-slate-600/10 text-slate-400 ring-slate-500/20';
    }
  });
  
  close() {
    this.detailClose.emit();
  }
  
  copyPlan() {
    if (!this.request().aiPlan) return;
    navigator.clipboard.writeText(this.request().aiPlan!).then(() => {
      this.copyState.set('copied');
      setTimeout(() => this.copyState.set('idle'), 2000);
    });
  }

  simulateReview() {
    this.requestService.updateRequestStatus(this.request().id, 'In Review');
  }
  
  simulateMerge() {
     this.requestService.updateRequestStatus(this.request().id, 'Done');
  }
}
