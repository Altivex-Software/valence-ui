import { Component } from '@angular/core';

import { AccordionComponent } from './components/accordion/accordion.component';
import { AccordionItemComponent } from './components/accordion/accordion-item/accordion-item.component';
import { FieldsetComponent } from './components/fieldset/fieldset.component';
import { PanelComponent } from './components/panel/panel.component';
import { TabComponent } from './components/tabs/tab.component';
import { TabsComponent } from './components/tabs/tabs.component';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

@Component({
  imports: [PanelComponent, FieldsetComponent, AccordionComponent, AccordionItemComponent, TabsComponent, TabComponent],
  template: `
    <val-panel header="Panel">Body</val-panel>
    <val-fieldset legend="Legend">Body</val-fieldset>
    <val-accordion><val-accordion-item title="Item">Body</val-accordion-item></val-accordion>
    <val-tabs><val-tab label="One">1</val-tab><val-tab label="Two">2</val-tab></val-tabs>
  `,
})
class ContainersHost {}

const LIGHT_TEXT = 'rgb(245, 245, 245)';

describe('Panel, fieldset, accordion and tabs themes', () => {
  afterEach(() => document.documentElement.classList.remove('val-theme-dark'));

  const host = () => render(ContainersHost).nativeElement as HTMLElement;

  function dark(): HTMLElement {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');
    return host();
  }

  it('follows the dark theme in their headers and contents', () => {
    const element = dark();

    expect(styleOf(element, '.val-fieldset__legend').color).toBe(LIGHT_TEXT);
    expect(styleOf(element, '.val-accordion-item__header').color).toBe(LIGHT_TEXT);
    expect(styleOf(element, '.val-accordion-item__content-inner').color).toBe('rgb(207, 207, 207)');
    expect(styleOf(element, '.val-accordion-item').backgroundColor).toBe('rgb(44, 44, 46)');
  });

  it('keeps inactive tabs easy to see in dark, and as they were without a theme', () => {
    const inactive = '.val-tabs__tab-label:not(.val-tabs__tab-label--active)';
    expect(styleOf(host(), inactive).opacity).toBe('0.5');

    expect(styleOf(dark(), inactive).opacity).toBe('0.85');
  });
});
