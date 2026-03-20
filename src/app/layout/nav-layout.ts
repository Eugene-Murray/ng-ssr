import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nav-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './nav-layout.html',
  styleUrl: './nav-layout.scss',
})
export class NavLayoutComponent {
  navItems = [
    { label: 'Home', icon: 'pi pi-home', route: '/home' },
    { label: 'Forms', icon: 'pi pi-pencil', route: '/forms' },
    { label: 'Data', icon: 'pi pi-table', route: '/data' },
    { label: 'Buttons', icon: 'pi pi-bolt', route: '/buttons' },
    { label: 'Panels', icon: 'pi pi-th-large', route: '/panels' },
    { label: 'Overlays', icon: 'pi pi-clone', route: '/overlays' },
    { label: 'Menus', icon: 'pi pi-bars', route: '/menus' },
    { label: 'Messages', icon: 'pi pi-comment', route: '/messages' },
    { label: 'Media', icon: 'pi pi-images', route: '/media' },
  ];
}
