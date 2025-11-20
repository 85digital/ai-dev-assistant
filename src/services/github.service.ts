
import { Injectable, signal, effect } from '@angular/core';

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  owner: {
    login: string;
    avatar_url: string;
  };
  html_url: string;
  description: string | null;
}

export interface GithubUser {
  login: string;
  avatar_url: string;
}

export type GithubConnectionStatus = 'idle' | 'loading' | 'connected' | 'error';

const GITHUB_PAT_KEY = 'github_pat';

@Injectable({ providedIn: 'root' })
export class GithubService {
  pat = signal<string | null>(localStorage.getItem(GITHUB_PAT_KEY));
  status = signal<GithubConnectionStatus>('idle');
  user = signal<GithubUser | null>(null);
  repos = signal<GithubRepo[]>([]);
  error = signal<string | null>(null);

  constructor() {
    // Auto-connect if a PAT is found in localStorage
    if (this.pat()) {
      this.connect(this.pat()!);
    }
  }

  async connect(token: string) {
    this.status.set('loading');
    this.error.set(null);
    this.pat.set(token);
    
    try {
      // 1. Validate token by fetching user profile
      const userResponse = await fetch('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!userResponse.ok) {
        throw new Error('Invalid or expired Personal Access Token.');
      }
      
      const userData = await userResponse.json();
      this.user.set({ login: userData.login, avatar_url: userData.avatar_url });

      // 2. Fetch user repositories
      const reposResponse = await fetch('https://api.github.com/user/repos?sort=updated&per_page=100', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!reposResponse.ok) {
         throw new Error('Failed to fetch repositories.');
      }

      this.repos.set(await reposResponse.json());
      this.status.set('connected');
      localStorage.setItem(GITHUB_PAT_KEY, token);

    } catch (err: any) {
      this.error.set(err.message);
      this.status.set('error');
      this.user.set(null);
      this.repos.set([]);
      localStorage.removeItem(GITHUB_PAT_KEY);
    }
  }

  disconnect() {
    this.pat.set(null);
    this.user.set(null);
    this.repos.set([]);
    this.status.set('idle');
    this.error.set(null);
    localStorage.removeItem(GITHUB_PAT_KEY);
  }
}
