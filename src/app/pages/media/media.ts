import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser, TitleCasePipe, NgStyle } from '@angular/common';
import { Carousel } from 'primeng/carousel';
import { Timeline } from 'primeng/timeline';
import { Avatar } from 'primeng/avatar';
import { AvatarGroup } from 'primeng/avatargroup';
import { Tag } from 'primeng/tag';
import { Chip } from 'primeng/chip';
import { Image } from 'primeng/image';
import { UIChart } from 'primeng/chart';
import { Button } from 'primeng/button';
import { Tooltip } from 'primeng/tooltip';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [
    Carousel, Timeline, Avatar, AvatarGroup, Tag, Chip, Image,
    UIChart, Button, Tooltip, TitleCasePipe, NgStyle,
  ],
  templateUrl: './media.html',
})
export class MediaPageComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);

  // --- Carousel ---
  products = [
    { name: 'Bamboo Watch',    category: 'Accessories', price: 65,  image: 'https://primefaces.org/cdn/primevue/images/product/bamboo-watch.jpg' },
    { name: 'Black Watch',     category: 'Accessories', price: 72,  image: 'https://primefaces.org/cdn/primevue/images/product/black-watch.jpg'  },
    { name: 'Blue Band',       category: 'Fitness',     price: 79,  image: 'https://primefaces.org/cdn/primevue/images/product/blue-band.jpg'    },
    { name: 'Blue T-Shirt',    category: 'Clothing',    price: 29,  image: 'https://primefaces.org/cdn/primevue/images/product/blue-t-shirt.jpg' },
    { name: 'Bracelet',        category: 'Accessories', price: 15,  image: 'https://primefaces.org/cdn/primevue/images/product/bracelet.jpg'     },
    { name: 'Brown Purse',     category: 'Accessories', price: 120, image: 'https://primefaces.org/cdn/primevue/images/product/brown-purse.jpg'  },
  ];

  responsiveOptions = [
    { breakpoint: '1400px', numVisible: 3, numScroll: 1 },
    { breakpoint: '1024px', numVisible: 2, numScroll: 1 },
    { breakpoint: '640px',  numVisible: 1, numScroll: 1 },
  ];

  // --- Timeline ---
  timelineEvents = [
    { status: 'Project Kickoff',     date: 'Jan 2025', icon: 'pi pi-flag',        color: '#6366f1', description: 'Initial planning and team formation.'   },
    { status: 'Design Phase',        date: 'Feb 2025', icon: 'pi pi-palette',     color: '#22c55e', description: 'UI/UX wireframes and prototyping.'        },
    { status: 'Development Started', date: 'Mar 2025', icon: 'pi pi-code',        color: '#f59e0b', description: 'Frontend + backend development begins.'   },
    { status: 'Beta Release',        date: 'May 2025', icon: 'pi pi-send',        color: '#3b82f6', description: 'Beta testing with select users.'           },
    { status: 'Production Launch',   date: 'Jun 2025', icon: 'pi pi-check-circle',color: '#ef4444', description: 'Full production rollout complete 🎉'       },
  ];

  // --- Team members ---
  teamMembers = [
    { name: 'Alice',   role: 'Lead Dev',   initials: 'AL', color: '#6366f1' },
    { name: 'Bob',     role: 'Designer',   initials: 'BO', color: '#22c55e' },
    { name: 'Carol',   role: 'DevOps',     initials: 'CA', color: '#f59e0b' },
    { name: 'Dave',    role: 'QA',         initials: 'DA', color: '#ef4444' },
    { name: 'Eve',     role: 'PM',         initials: 'EV', color: '#3b82f6' },
    { name: 'Frank',   role: 'Backend',    initials: 'FR', color: '#8b5cf6' },
  ];

  // --- Tags ---
  tagSeverities: Array<'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast'> =
    ['success', 'info', 'warn', 'danger', 'secondary', 'contrast'];

  // --- Charts ---
  barChartData: any;
  lineChartData: any;
  pieChartData: any;
  barChartOptions: any;
  lineChartOptions: any;
  pieChartOptions: any;

  ngOnInit() {
    if (this.isBrowser) {
      const docStyle = getComputedStyle(document.documentElement);
      const textColor = docStyle.getPropertyValue('--p-surface-700') || '#374151';
      const gridColor = docStyle.getPropertyValue('--p-surface-200') || '#e5e7eb';

      this.barChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          { label: 'Revenue', backgroundColor: '#6366f1',  data: [65, 59, 80, 81, 56, 72, 90] },
          { label: 'Users',   backgroundColor: '#22c55e',  data: [28, 48, 40, 19, 86, 37, 55] },
        ],
      };

      this.lineChartData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [
          {
            label: 'Page Views',
            data: [4200, 5300, 4800, 6100, 5500, 7200],
            fill: true,
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99,102,241,0.1)',
            tension: 0.4,
          },
          {
            label: 'Unique Visitors',
            data: [2100, 2800, 2500, 3400, 3000, 4100],
            fill: false,
            borderColor: '#22c55e',
            borderDash: [5, 5],
            tension: 0.4,
          },
        ],
      };

      this.pieChartData = {
        labels: ['Angular', 'React', 'Vue', 'Svelte', 'Other'],
        datasets: [{
          data: [42, 30, 15, 8, 5],
          backgroundColor: ['#6366f1', '#3b82f6', '#22c55e', '#f59e0b', '#94a3b8'],
          hoverOffset: 6,
        }],
      };

      const sharedOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: textColor, font: { size: 12 } } },
        },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor } },
        },
      };

      this.barChartOptions  = { ...sharedOptions };
      this.lineChartOptions = { ...sharedOptions };
      this.pieChartOptions  = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor } } },
      };
    }
  }
}
