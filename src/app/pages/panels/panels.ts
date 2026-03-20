import { Component, signal } from '@angular/core';
import { Panel } from 'primeng/panel';
import { Card } from 'primeng/card';
import { Accordion, AccordionPanel, AccordionHeader, AccordionContent } from 'primeng/accordion';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from 'primeng/tabs';
import { Fieldset } from 'primeng/fieldset';
import { Divider } from 'primeng/divider';
import { Splitter } from 'primeng/splitter';
import { Toolbar } from 'primeng/toolbar';
import { ScrollPanel } from 'primeng/scrollpanel';
import { Stepper, StepList, Step, StepPanels, StepPanel } from 'primeng/stepper';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-panels-page',
  standalone: true,
  imports: [
    Panel, Card,
    Accordion, AccordionPanel, AccordionHeader, AccordionContent,
    Tabs, TabList, Tab, TabPanels, TabPanel,
    Fieldset, Divider,
    Splitter,
    Toolbar, ScrollPanel,
    Stepper, StepList, Step, StepPanels, StepPanel,
    Button,
  ],
  templateUrl: './panels.html',
})
export class PanelsPageComponent {
  activeTab = signal('0');
  accordionValue = signal<string[]>([]);
  activeStep = signal(1);

  nextStep() {
    this.activeStep.update((s) => Math.min(s + 1, 3));
  }

  prevStep() {
    this.activeStep.update((s) => Math.max(s - 1, 1));
  }
}
