import { Component } from '@angular/core';
import { NavLayoutComponent } from './layout/nav-layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavLayoutComponent],
  template: '<app-nav-layout></app-nav-layout>',
})
export class App {}
