import { Component } from '@angular/core';

import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { TableComponent, ValenceTemplateDirective } from './table.component';

@Component({
  imports: [TableComponent, ValenceTemplateDirective],
  template: `
    <val-table [value]="rows">
      <ng-template valTemplate="header"><tr><th>Name</th></tr></ng-template>
      <ng-template valTemplate="body" let-row><tr><td>{{ row.name }}</td></tr></ng-template>
    </val-table>
  `,
})
class HostComponent {
  rows = [{ id: '1', name: 'Rice' }];
}

describe('TableComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('keeps the default look when no variable is set', () => {
    const root: HTMLElement = render(HostComponent).nativeElement;

    expect(styleOf(root, '.val-table-container').borderTopLeftRadius).toBe('8px');
    expect(styleOf(root, 'th').color).toBe('rgb(71, 85, 105)');
    expect(styleOf(root, 'td').color).toBe('rgb(51, 65, 85)');
  });

  it('takes its box, header and cells from variables', () => {
    restore = setCssVariables({
      '--val-table-radius': '14px',
      '--val-table-border-color': 'rgb(1, 2, 3)',
      '--val-table-header-bg': 'rgb(4, 5, 6)',
      '--val-table-header-color': 'rgb(7, 8, 9)',
      '--val-table-cell-color': 'rgb(10, 11, 12)',
      '--val-table-cell-padding': '3px',
      '--val-table-font-size': '13px',
    });
    const root: HTMLElement = render(HostComponent).nativeElement;

    expect(styleOf(root, '.val-table-container').borderTopLeftRadius).toBe('14px');
    expect(styleOf(root, '.val-table-container').borderTopColor).toBe('rgb(1, 2, 3)');
    expect(styleOf(root, '.val-table-thead').backgroundColor).toBe('rgb(4, 5, 6)');
    expect(styleOf(root, 'th').color).toBe('rgb(7, 8, 9)');
    expect(styleOf(root, 'td').color).toBe('rgb(10, 11, 12)');
    expect(styleOf(root, 'td').paddingTop).toBe('3px');
    expect(styleOf(root, '.val-table').fontSize).toBe('13px');
  });
});
