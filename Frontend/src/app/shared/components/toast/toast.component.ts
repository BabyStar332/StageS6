import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LoadingService } from '@app/core/services/loading.service';

export interface ToastMessage {
  text: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit, OnDestroy {
  message: ToastMessage | null = null;
  visible = false;
  private subscription: Subscription;
  private timeout: any;

  constructor(private loadingService: LoadingService) {
    this.subscription = this.loadingService.message$.subscribe(msg => {
      if (msg) {
        this.showMessage(msg);
      }
    });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }

  private showMessage(text: string): void {
    const type = this.getTypeFromMessage(text);
    this.message = { text, type };
    this.visible = true;
    
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    
    this.timeout = setTimeout(() => {
      this.visible = false;
      this.message = null;
    }, 5000);
  }

  private getTypeFromMessage(message: string): 'success' | 'error' | 'info' | 'warning' {
    if (message.includes('✅') || message.includes('succès')) return 'success';
    if (message.includes('❌') || message.includes('erreur')) return 'error';
    if (message.includes('⚠️')) return 'warning';
    return 'info';
  }

  close(): void {
    this.visible = false;
    this.message = null;
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }
}