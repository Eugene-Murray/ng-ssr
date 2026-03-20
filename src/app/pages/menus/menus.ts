import { Component, signal, ViewChild } from '@angular/core';
import { Menu } from 'primeng/menu';
import { Menubar } from 'primeng/menubar';
import { Breadcrumb } from 'primeng/breadcrumb';
import { TieredMenu } from 'primeng/tieredmenu';
import { PanelMenu } from 'primeng/panelmenu';
import { ContextMenu } from 'primeng/contextmenu';
import { Steps } from 'primeng/steps';
import { Button } from 'primeng/button';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-menus-page',
  standalone: true,
  imports: [Menu, Menubar, Breadcrumb, TieredMenu, PanelMenu, ContextMenu, Steps, Button],
  templateUrl: './menus.html',
})
export class MenusPageComponent {
  @ViewChild('popupMenu') popupMenu!: Menu;
  @ViewChild('tieredMenuRef') tieredMenuRef!: TieredMenu;

  activeStep = signal(1);

  breadcrumbItems: MenuItem[] = [
    { label: 'Home', icon: 'pi pi-home', routerLink: '/home' },
    { label: 'Forms', routerLink: '/forms' },
    { label: 'Current Page' },
  ];

  stepsItems: MenuItem[] = [
    { label: 'Cart' },
    { label: 'Shipping' },
    { label: 'Payment' },
    { label: 'Confirmation' },
  ];

  staticMenuItems: MenuItem[] = [
    {
      label: 'Profile',
      items: [
        { label: 'Account', icon: 'pi pi-user' },
        { label: 'Settings', icon: 'pi pi-cog' },
        { separator: true },
        { label: 'Logout', icon: 'pi pi-sign-out' },
      ],
    },
    {
      label: 'Navigation',
      items: [
        { label: 'Dashboard', icon: 'pi pi-home', badge: '3' },
        { label: 'Messages', icon: 'pi pi-envelope', badge: '12' },
        { label: 'Analytics', icon: 'pi pi-chart-bar' },
      ],
    },
  ];

  menubarItems: MenuItem[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
    },
    {
      label: 'Products',
      icon: 'pi pi-box',
      items: [
        { label: 'Electronics', icon: 'pi pi-mobile' },
        { label: 'Clothing', icon: 'pi pi-tag' },
        { label: 'Books', icon: 'pi pi-book' },
        { separator: true },
        { label: 'All Products', icon: 'pi pi-list' },
      ],
    },
    {
      label: 'Reports',
      icon: 'pi pi-chart-line',
      items: [
        { label: 'Sales Report', icon: 'pi pi-chart-bar' },
        { label: 'Inventory', icon: 'pi pi-database' },
        {
          label: 'Exports',
          icon: 'pi pi-upload',
          items: [
            { label: 'Export as CSV', icon: 'pi pi-file' },
            { label: 'Export as PDF', icon: 'pi pi-file-pdf' },
          ],
        },
      ],
    },
    {
      label: 'Help',
      icon: 'pi pi-question-circle',
      items: [
        { label: 'Documentation', icon: 'pi pi-external-link' },
        { label: 'Support', icon: 'pi pi-envelope' },
      ],
    },
  ];

  tieredMenuItems: MenuItem[] = [
    {
      label: 'File',
      icon: 'pi pi-file',
      items: [
        { label: 'New', icon: 'pi pi-plus' },
        { label: 'Open', icon: 'pi pi-folder-open' },
        {
          label: 'Recent',
          icon: 'pi pi-clock',
          items: [
            { label: 'report.pdf' },
            { label: 'data.xlsx' },
            { label: 'notes.txt' },
          ],
        },
        { separator: true },
        { label: 'Save', icon: 'pi pi-save' },
      ],
    },
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      items: [
        { label: 'Undo', icon: 'pi pi-undo' },
        { label: 'Redo', icon: 'pi pi-refresh' },
        { separator: true },
        { label: 'Cut', icon: 'pi pi-times' },
        { label: 'Copy', icon: 'pi pi-copy' },
        { label: 'Paste', icon: 'pi pi-clone' },
      ],
    },
    {
      label: 'View',
      icon: 'pi pi-eye',
      items: [
        { label: 'Zoom In', icon: 'pi pi-search-plus' },
        { label: 'Zoom Out', icon: 'pi pi-search-minus' },
        { label: 'Full Screen', icon: 'pi pi-window-maximize' },
      ],
    },
  ];

  panelMenuItems: MenuItem[] = [
    {
      label: 'Components',
      icon: 'pi pi-box',
      expanded: true,
      items: [
        { label: 'Forms', icon: 'pi pi-pencil', routerLink: '/forms' },
        { label: 'Data', icon: 'pi pi-table', routerLink: '/data' },
        { label: 'Buttons', icon: 'pi pi-bolt', routerLink: '/buttons' },
      ],
    },
    {
      label: 'Layouts',
      icon: 'pi pi-desktop',
      items: [
        { label: 'Panels', icon: 'pi pi-th-large', routerLink: '/panels' },
        { label: 'Overlays', icon: 'pi pi-clone', routerLink: '/overlays' },
      ],
    },
    {
      label: 'Utilities',
      icon: 'pi pi-wrench',
      items: [
        { label: 'Messages', icon: 'pi pi-comment', routerLink: '/messages' },
        { label: 'Media', icon: 'pi pi-images', routerLink: '/media' },
      ],
    },
  ];

  contextMenuItems: MenuItem[] = [
    { label: 'View', icon: 'pi pi-eye' },
    { label: 'Edit', icon: 'pi pi-pencil' },
    { label: 'Copy', icon: 'pi pi-copy' },
    { separator: true },
    { label: 'Delete', icon: 'pi pi-trash', style: { color: 'var(--p-red-500)' } },
  ];

  popupMenuItems: MenuItem[] = [
    { label: 'New Tab', icon: 'pi pi-plus' },
    { label: 'Duplicate', icon: 'pi pi-copy' },
    { separator: true },
    { label: 'Pin', icon: 'pi pi-thumbtack' },
    { label: 'Close', icon: 'pi pi-times' },
  ];
}
