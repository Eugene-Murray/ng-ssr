import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { OrderList } from 'primeng/orderlist';
import { PickList } from 'primeng/picklist';
import { Tree } from 'primeng/tree';
import { TreeNode } from 'primeng/api';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'instock' | 'lowstock' | 'outofstock';
}

@Component({
  selector: 'app-data-page',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, TableModule, Tag, InputText, IconField, InputIcon, OrderList, PickList, Tree],
  templateUrl: './data.html',
})
export class DataPageComponent {
  tableGlobalFilter = signal('');
  selectedProducts = signal<Product[]>([]);

  products: Product[] = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 45, status: 'instock' },
    { id: 2, name: 'Running Shoes', category: 'Footwear', price: 79.95, stock: 8, status: 'lowstock' },
    { id: 3, name: 'Smart Watch', category: 'Electronics', price: 249.0, stock: 0, status: 'outofstock' },
    { id: 4, name: 'Coffee Maker', category: 'Appliances', price: 59.99, stock: 21, status: 'instock' },
    { id: 5, name: 'Yoga Mat', category: 'Sports', price: 29.90, stock: 3, status: 'lowstock' },
    { id: 6, name: 'Mechanical Keyboard', category: 'Electronics', price: 149.00, stock: 30, status: 'instock' },
    { id: 7, name: 'Water Bottle', category: 'Sports', price: 24.99, stock: 0, status: 'outofstock' },
    { id: 8, name: 'Desk Lamp', category: 'Office', price: 44.99, stock: 15, status: 'instock' },
    { id: 9, name: 'Backpack', category: 'Accessories', price: 65.00, stock: 6, status: 'lowstock' },
    { id: 10, name: 'Bluetooth Speaker', category: 'Electronics', price: 39.99, stock: 50, status: 'instock' },
  ];

  sourceList = [
    { name: 'Angular', icon: 'pi pi-code' },
    { name: 'React', icon: 'pi pi-code' },
    { name: 'Vue', icon: 'pi pi-code' },
    { name: 'Svelte', icon: 'pi pi-code' },
    { name: 'SolidJS', icon: 'pi pi-code' },
  ];
  targetList: { name: string; icon: string }[] = [];

  teamList = [
    { name: 'Alice Johnson', role: 'Frontend' },
    { name: 'Bob Smith', role: 'Backend' },
    { name: 'Carol White', role: 'Design' },
    { name: 'Dave Brown', role: 'DevOps' },
    { name: 'Eve Davis', role: 'QA' },
  ];

  treeNodes: TreeNode[] = [
    {
      label: 'Documents',
      icon: 'pi pi-folder',
      expanded: true,
      children: [
        {
          label: 'Work',
          icon: 'pi pi-folder',
          children: [
            { label: 'Report Q1.pdf', icon: 'pi pi-file' },
            { label: 'Presentation.pptx', icon: 'pi pi-file' },
          ],
        },
        {
          label: 'Personal',
          icon: 'pi pi-folder',
          children: [
            { label: 'Invoice.pdf', icon: 'pi pi-file' },
            { label: 'Resume.docx', icon: 'pi pi-file' },
          ],
        },
      ],
    },
    {
      label: 'Pictures',
      icon: 'pi pi-folder',
      children: [
        { label: 'vacation.jpg', icon: 'pi pi-image' },
        { label: 'profile.png', icon: 'pi pi-image' },
      ],
    },
    { label: 'Downloads', icon: 'pi pi-folder', children: [] },
  ];

  getStatusSeverity(status: string): 'success' | 'warn' | 'danger' {
    const map: Record<string, 'success' | 'warn' | 'danger'> = {
      instock: 'success',
      lowstock: 'warn',
      outofstock: 'danger',
    };
    return map[status] ?? 'danger';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      instock: 'In Stock',
      lowstock: 'Low Stock',
      outofstock: 'Out of Stock',
    };
    return map[status] ?? status;
  }
}
