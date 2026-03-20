import { Component, inject, signal, ViewChild } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Drawer } from 'primeng/drawer';
import { Popover } from 'primeng/popover';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmPopup } from 'primeng/confirmpopup';
import { Tooltip } from 'primeng/tooltip';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { ConfirmationService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-overlays-page',
  standalone: true,
  providers: [ConfirmationService, MessageService],
  imports: [Dialog, Drawer, Popover, ConfirmDialog, ConfirmPopup, Tooltip, Button, Tag, Toast],
  templateUrl: './overlays.html',
})
export class OverlaysPageComponent {
  confirmService = inject(ConfirmationService);
  messageService = inject(MessageService);

  // Dialog
  basicDialogVisible = signal(false);
  formDialogVisible = signal(false);

  // Drawer
  drawerVisible = signal(false);
  drawerPosition = signal<'left' | 'right' | 'top' | 'bottom'>('right');

  // Popover
  @ViewChild('popoverRef') popoverRef!: Popover;
  @ViewChild('profilePopoverRef') profilePopoverRef!: Popover;

  openDrawer(pos: 'left' | 'right' | 'top' | 'bottom') {
    this.drawerPosition.set(pos);
    this.drawerVisible.set(true);
  }

  showConfirmDialog() {
    this.confirmService.confirm({
      message: 'Are you sure you want to delete this item?',
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes, Delete',
      rejectLabel: 'Cancel',
      acceptButtonProps: { severity: 'danger' },
      accept: () => {
        this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'Item was removed.' });
      },
      reject: () => {
        this.messageService.add({ severity: 'info', summary: 'Cancelled', detail: 'Action cancelled.' });
      },
    });
  }

  showConfirmPopup(event: Event) {
    this.confirmService.confirm({
      target: event.target as EventTarget,
      message: 'Are you sure you want to proceed?',
      rejectButtonProps: { severity: 'secondary', outlined: true },
      accept: () => {
        this.messageService.add({ severity: 'success', summary: 'Confirmed', detail: 'Action completed.' });
      },
      reject: () => {
        this.messageService.add({ severity: 'info', summary: 'Rejected', detail: 'You declined.' });
      },
    });
  }

  userProfile = {
    name: 'Alice Johnson',
    role: 'Senior Frontend Engineer',
    email: 'alice@example.com',
    location: 'San Francisco, CA',
  };
}
