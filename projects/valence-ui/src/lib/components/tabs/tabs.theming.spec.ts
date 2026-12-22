import { Component } from '@angular/core';

import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { TabComponent } from './tab.component';
import { TabsComponent } from './tabs.component';

@Component({
  imports: [TabsComponent, TabComponent],
  template: `<val-tabs><val-tab label="One">1</val-tab><val-tab label="Two">2</val-tab></val-tabs>`,
})
class HostComponent {}

describe('TabsComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('takes its color, line and text from variables', () => {
    restore = setCssVariables({
      '--val-tabs-color': 'rgb(1, 2, 3)',
      '--val-tabs-border-color': 'rgb(4, 5, 6)',
      '--val-tabs-font-size': '13px',
      '--val-tabs-font-weight': '700',
    });
    const root: HTMLElement = render(HostComponent).nativeElement;
    const tab = styleOf(root, '.val-tabs__tab-label');

    expect(tab.color).toBe('rgb(1, 2, 3)');
    expect(tab.fontSize).toBe('13px');
    expect(tab.fontWeight).toBe('700');
    expect(styleOf(root, '.val-tabs__header').borderBottomColor).toBe('rgb(4, 5, 6)');
  });
});
