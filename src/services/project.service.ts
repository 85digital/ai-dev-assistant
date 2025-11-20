
import { Injectable, signal, inject, effect } from '@angular/core';
import { Project } from '../models/request.model';
import { GithubService } from './github.service';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private githubService = inject(GithubService);
  projects = signal<Project[]>([]);

  constructor() {
    effect(() => {
      const repos = this.githubService.repos();
      const mappedProjects: Project[] = repos.map(repo => ({
        id: repo.full_name,
        name: repo.full_name,
      }));
      this.projects.set(mappedProjects);
    });
  }

  getProjectName(id: string): string {
    // If the project is in the list, return its name, otherwise return the ID itself.
    // This handles cases where a request is for a repo that has since been deleted.
    return this.projects().find(p => p.id === id)?.name ?? id;
  }
}
