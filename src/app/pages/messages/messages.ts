import { Component, inject, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { Message } from 'primeng/message';
import { Button } from 'primeng/button';
import { MeterGroup } from 'primeng/metergroup';
import { ProgressBar } from 'primeng/progressbar';
import { ProgressSpinner } from 'primeng/progressspinner';
import { Skeleton } from 'primeng/skeleton';
import { Badge } from 'primeng/badge';
import { OverlayBadge } from 'primeng/overlaybadge';
import { Avatar } from 'primeng/avatar';
import { Divider } from 'primeng/divider';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [
    Toast, Message, Button, MeterGroup, ProgressBar, ProgressSpinner,
    Skeleton, Badge, OverlayBadge, Avatar, Divider,
  ],
  providers: [MessageService],
  templateUrl: './messages.html',
})
export class MessagesPageComponent {
  private messageService = inject(MessageService);

  progressValue = signal(60);
  showSkeleton = signal(true);
  storageData = [
    { label: 'Documents', color: '#6366f1', value: 38 },
    { label: 'Images', color: '#22c55e', value: 24 },
    { label: 'Videos', color: '#f59e0b', value: 20 },
    { label: 'Other', color: '#94a3b8', value: 18 },
  ];

  showToast(severity: string) {
    const configs: Record<string, { summary: string; detail: string }> = {
      success: { summary: 'Success', detail: 'Action completed successfully.' },
      info:    { summary: 'Information', detail: 'Here is some useful info.' },
      warn:    { summary: 'Warning', detail: 'Please review this notice.' },
      error:   { summary: 'Error', detail: 'Something went wrong. Please try again.' },
    };
    const c = configs[severity];
    this.messageService.add({ severity, summary: c.summary, detail: c.detail, life: 4000 });
  }

  showMultipleToasts() {
    this.messageService.addAll([
      { severity: 'info',    summary: 'Step 1', detail: 'File uploaded.',    life: 3000 },
      { severity: 'success', summary: 'Step 2', detail: 'File processed.',   life: 4000 },
      { severity: 'warn',    summary: 'Step 3', detail: 'Review required.',  life: 5000 },
    ]);
  }

  simulateProgress() {
    this.progressValue.set(0);
    const interval = setInterval(() => {
      this.progressValue.update(v => {
        if (v >= 100) { clearInterval(interval); return 100; }
        return v + 5;
      });
    }, 150);
  }

  toggleSkeleton() {
    this.showSkeleton.update(v => !v);
  }
}
