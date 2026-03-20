import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Button, Tag],
  templateUrl: './home.html',
})
export class HomeComponent {
  categories = [
    {
      title: 'Forms',
      description: 'InputText, Select, DatePicker, Checkbox, RadioButton, ToggleSwitch, Slider, Rating, ColorPicker, Knob, Password, InputMask, InputOtp, AutoComplete, MultiSelect.',
      icon: 'pi pi-pencil',
      route: '/forms',
      count: '15+',
      severity: 'info' as const,
    },
    {
      title: 'Data',
      description: 'DataTable with sorting, filtering, pagination & selection. DataView, OrderList, PickList, Tree, TreeTable, and Virtual Scroller.',
      icon: 'pi pi-table',
      route: '/data',
      count: '6+',
      severity: 'success' as const,
    },
    {
      title: 'Buttons',
      description: 'All Button variants and severities, ButtonGroup, SplitButton, SpeedDial, ToggleButton, SelectButton, and Inplace.',
      icon: 'pi pi-bolt',
      route: '/buttons',
      count: '7+',
      severity: 'warn' as const,
    },
    {
      title: 'Panels',
      description: 'Panel, Card, Accordion (new API), Tabs (new API), Fieldset, Divider, Splitter, Toolbar, ScrollPanel, and Stepper.',
      icon: 'pi pi-th-large',
      route: '/panels',
      count: '10+',
      severity: 'info' as const,
    },
    {
      title: 'Overlays',
      description: 'Dialog (maximizable), Drawer (all positions), Popover, ConfirmDialog, ConfirmPopup, and Tooltip directive.',
      icon: 'pi pi-clone',
      route: '/overlays',
      count: '6',
      severity: 'danger' as const,
    },
    {
      title: 'Menus',
      description: 'Menu, Menubar, Breadcrumb, TieredMenu, PanelMenu, ContextMenu, MegaMenu, Steps, and Dock.',
      icon: 'pi pi-bars',
      route: '/menus',
      count: '9',
      severity: 'secondary' as const,
    },
    {
      title: 'Messages',
      description: 'Toast (all severities), Message, MeterGroup, ProgressBar, ProgressSpinner, Skeleton content placeholders, and BlockUI.',
      icon: 'pi pi-comment',
      route: '/messages',
      count: '7',
      severity: 'warn' as const,
    },
    {
      title: 'Media',
      description: 'Carousel, Timeline, Avatar & AvatarGroup, Tag, Chip, OverlayBadge, Image with preview, and Chart.js integration.',
      icon: 'pi pi-images',
      route: '/media',
      count: '8+',
      severity: 'success' as const,
    },
  ];
}
