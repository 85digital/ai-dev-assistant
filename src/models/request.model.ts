export interface Project {
  id: string;
  name: string;
}

export type RequestType = 'Feature' | 'Bug';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type RequestStatus = 'Draft' | 'Generating Plan' | 'In Progress' | 'In Review' | 'Done' | 'Error';

export interface NewRequest {
  projectId: string;
  type: RequestType;
  title: string;
  description: string;
  priority: Priority;
}

export interface DevRequest extends NewRequest {
  id: string;
  status: RequestStatus;
  submittedAt: Date;
  aiPlan?: string;
  error?: string;
}