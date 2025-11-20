

import { Component, ChangeDetectionStrategy, output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { NewRequest, Priority, RequestType } from '../../models/request.model';
import { GithubService } from '../../services/github.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './request-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestFormComponent {
  formClose = output<void>();
  formSubmit = output<NewRequest>();

  projectService = inject(ProjectService);
  githubService = inject(GithubService);
  fb = inject(FormBuilder);

  projects = this.projectService.projects;
  
  requestTypes: RequestType[] = ['Feature', 'Bug'];
  priorities: Priority[] = ['Low', 'Medium', 'High', 'Critical'];

  requestForm = this.fb.group({
    projectId: ['', Validators.required],
    type: ['Feature' as RequestType, Validators.required],
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(2000)]],
    priority: ['Medium' as Priority, Validators.required],
  });

  close() {
    this.formClose.emit();
  }

  submit() {
    if (this.requestForm.valid) {
      this.formSubmit.emit(this.requestForm.value as NewRequest);
    }
  }
}
