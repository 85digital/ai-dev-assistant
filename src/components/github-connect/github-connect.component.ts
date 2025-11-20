
import { Component, ChangeDetectionStrategy, inject, output, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { GithubService } from '../../services/github.service';

@Component({
  selector: 'app-github-connect',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './github-connect.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GithubConnectComponent {
  modalClose = output<void>();
  connectSuccess = output<void>();

  githubService = inject(GithubService);
  
  patControl = new FormControl('', [Validators.required]);

  constructor() {
    effect(() => {
      if (this.githubService.status() === 'connected') {
        this.connectSuccess.emit();
      }
    });
  }

  connect() {
    if (this.patControl.valid) {
      this.githubService.connect(this.patControl.value!);
    }
  }

  close() {
    this.modalClose.emit();
  }
}
