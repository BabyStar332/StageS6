import { Component, OnInit } from '@angular/core';
import { LoadingService } from '@app/core/services/loading.service';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss']
})
export class LoadingComponent implements OnInit {
  isLoading = false;
  loadingMessage: string | null = null;
  progress: number | null = null;
  total: number | null = null;

  constructor(private loadingService: LoadingService) {}

  ngOnInit(): void {
    this.loadingService.loading$.subscribe(state => {
      this.isLoading = state.isLoading;
      this.loadingMessage = state.message || null;
      this.progress = state.progress || null;
      this.total = state.total || null;
    });
  }

  getProgressPercentage(): number {
    if (this.progress !== null && this.total !== null && this.total > 0) {
      return (this.progress / this.total) * 100;
    }
    return 0;
  }
}