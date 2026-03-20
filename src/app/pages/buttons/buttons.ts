import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { ButtonGroup } from 'primeng/buttongroup';
import { SplitButton } from 'primeng/splitbutton';
import { SpeedDial } from 'primeng/speeddial';
import { ToggleButton } from 'primeng/togglebutton';
import { SelectButton } from 'primeng/selectbutton';
import { Inplace, InplaceDisplay, InplaceContent } from 'primeng/inplace';
import { InputText } from 'primeng/inputtext';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-buttons-page',
  standalone: true,
  imports: [
    FormsModule,
    Button, ButtonGroup, SplitButton, SpeedDial, ToggleButton, SelectButton,
    Inplace, InplaceDisplay, InplaceContent, InputText,
  ],
  templateUrl: './buttons.html',
})
export class ButtonsPageComponent {
  toggleChecked = signal(false);
  viewMode = signal('list');
  loading = signal(false);

  viewOptions = [
    { label: 'List', icon: 'pi pi-list', value: 'list' },
    { label: 'Grid', icon: 'pi pi-th-large', value: 'grid' },
    { label: 'Chart', icon: 'pi pi-chart-bar', value: 'chart' },
  ];

  splitActions: MenuItem[] = [
    { label: 'Save as Draft', icon: 'pi pi-file', command: () => {} },
    { label: 'Save & Publish', icon: 'pi pi-check', command: () => {} },
    { separator: true },
    { label: 'Discard', icon: 'pi pi-times', command: () => {} },
  ];

  speedDialItems: MenuItem[] = [
    { label: 'Add', icon: 'pi pi-plus', command: () => {} },
    { label: 'Edit', icon: 'pi pi-pencil', command: () => {} },
    { label: 'Share', icon: 'pi pi-share-alt', command: () => {} },
    { label: 'Delete', icon: 'pi pi-trash', command: () => {} },
  ];

  simulateLoad() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
