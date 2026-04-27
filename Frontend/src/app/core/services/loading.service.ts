import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface LoadingState {
  isLoading: boolean;
  message?: string;
  progress?: number;
  total?: number;
}

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<LoadingState>({ isLoading: false });
  private loadingMap = new Map<string, LoadingState>();
  private messageSubject = new BehaviorSubject<string | null>(null);
  
  loading$ = this.loadingSubject.asObservable();
  message$ = this.messageSubject.asObservable();

  start(key: string = 'global', message?: string): void {
    const state: LoadingState = { isLoading: true, message };
    this.loadingMap.set(key, state);
    this.updateGlobalState();
  }

  startWithProgress(key: string = 'global', message?: string, total?: number): void {
    const state: LoadingState = { isLoading: true, message, progress: 0, total };
    this.loadingMap.set(key, state);
    this.updateGlobalState();
  }

  updateProgress(key: string, progress: number, message?: string): void {
    const state = this.loadingMap.get(key);
    if (state) {
      state.progress = progress;
      if (message) state.message = message;
      this.loadingMap.set(key, state);
      this.updateGlobalState();
    }
  }

  incrementProgress(key: string, increment: number = 1, message?: string): void {
    const state = this.loadingMap.get(key);
    if (state && state.progress !== undefined && state.total) {
      const newProgress = Math.min(state.progress + increment, state.total);
      this.updateProgress(key, newProgress, message);
    }
  }

  stop(key: string = 'global'): void {
    this.loadingMap.delete(key);
    this.updateGlobalState();
  }

  stopAll(): void {
    this.loadingMap.clear();
    this.updateGlobalState();
  }

  isLoading(key?: string): boolean {
    if (key) {
      return this.loadingMap.has(key);
    }
    return this.loadingMap.size > 0;
  }

  getState(key: string): LoadingState | undefined {
    return this.loadingMap.get(key);
  }

  setMessage(message: string | null): void {
    this.messageSubject.next(message);
  }

  success(message: string, duration: number = 3000): void {
    this.messageSubject.next(`✅ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `✅ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }

  error(message: string, duration: number = 5000): void {
    this.messageSubject.next(`❌ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `❌ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }

  // AJOUT: Méthode info
  info(message: string, duration: number = 3000): void {
    this.messageSubject.next(`ℹ️ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `ℹ️ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }

  warning(message: string, duration: number = 4000): void {
    this.messageSubject.next(`⚠️ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `⚠️ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }

  async withLoading<T>(
    operation: () => Promise<T>,
    key: string = 'global',
    message?: string
  ): Promise<T> {
    this.start(key, message);
    try {
      return await operation();
    } finally {
      this.stop(key);
    }
  }

  async withProgress<T>(
    operation: (updateProgress: (progress: number, message?: string) => void) => Promise<T>,
    key: string = 'global',
    message?: string,
    total?: number
  ): Promise<T> {
    this.startWithProgress(key, message, total);
    const updateProgress = (progress: number, msg?: string) => {
      this.updateProgress(key, progress, msg);
    };
    try {
      return await operation(updateProgress);
    } finally {
      this.stop(key);
    }
  }

  private updateGlobalState(): void {
    if (this.loadingMap.size === 0) {
      this.loadingSubject.next({ isLoading: false });
      return;
    }

    let globalState: LoadingState = { isLoading: true };
    for (const state of this.loadingMap.values()) {
      if (state.message && !globalState.message) {
        globalState.message = state.message;
      }
      if (state.progress !== undefined && globalState.progress === undefined) {
        globalState.progress = state.progress;
        globalState.total = state.total;
      }
    }
    this.loadingSubject.next(globalState);
  }
}