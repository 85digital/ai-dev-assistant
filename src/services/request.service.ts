import { Injectable, signal, inject, effect } from '@angular/core';
import { DevRequest, NewRequest, RequestStatus } from '../models/request.model';
import { GeminiService } from './gemini.service';
import { firestore } from '../firebase.config';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  serverTimestamp, 
  query, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class RequestService {
  private geminiService = inject(GeminiService);
  private authService = inject(AuthService);
  
  requests = signal<DevRequest[]>([]);
  private requestsCollection = collection(firestore, 'requests');
  private unsubscribe: (() => void) | null = null;

  constructor() {
    effect(() => {
      const user = this.authService.user();
      
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }

      if (user) {
        this.subscribeToRequests();
      } else {
        this.requests.set([]);
      }
    });
  }

  private subscribeToRequests() {
    const q = query(this.requestsCollection, orderBy('submittedAt', 'desc'));
    this.unsubscribe = onSnapshot(q, (snapshot) => {
      const requestsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          ...data,
          id: doc.id,
          submittedAt: (data['submittedAt'] as Timestamp)?.toDate() ?? new Date(),
        } as DevRequest;
      });
      this.requests.set(requestsData);
    });
  }

  async addRequest(newRequest: NewRequest) {
    const user = this.authService.user();
    if (!user) throw new Error('User not authenticated');

    const docRef = await addDoc(this.requestsCollection, {
      ...newRequest,
      submittedAt: serverTimestamp(),
      status: 'Generating Plan',
      ownerUid: user.uid
    });

    try {
      const plan = await this.geminiService.generatePlan(newRequest);
      await updateDoc(doc(this.requestsCollection, docRef.id), {
        status: 'In Progress',
        aiPlan: plan,
      });
    } catch (error: any) {
      console.error('Failed to generate plan:', error);
      await updateDoc(doc(this.requestsCollection, docRef.id), {
          status: 'Error',
          error: error.message
      });
    }
  }
  
  async updateRequestStatus(id: string, status: RequestStatus) {
    const requestDoc = doc(this.requestsCollection, id);
    await updateDoc(requestDoc, { status });
  }
}