import { Component } from '@angular/core';

import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { ProgressSpinnerComponent, SpinnerIndicatorDirective } from './progress-spinner.component';

@Component({
  imports: [ProgressSpinnerComponent, SpinnerIndicatorDirective],
  template: `
    <val-progress-spinner size="3rem" severity="success">
      <svg valSpinnerIndicator viewBox="0 0 10 10"><circle class="dot" cx="5" cy="5" r="2" fill="currentColor" /></svg>
    </val-progress-spinner>
  `,
})
class CustomIndicatorHost {}

describe('ProgressSpinnerComponent', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
  });

  it('draws the ring when no indicator is given', () => {
    const host = render(ProgressSpinnerComponent).nativeElement as HTMLElement;

    expect(host.querySelector('.val-progress-spinner-circle')).not.toBeNull();
  });

  it('draws the indicator of the project instead of the ring, at the size of the spinner', () => {
    const host = render(CustomIndicatorHost).nativeElement as HTMLElement;
    const indicator = host.querySelector<SVGElement>('[valSpinnerIndicator]');

    expect(host.querySelector('.val-progress-spinner-circle')).toBeNull();
    expect(indicator).not.toBeNull();
    expect(indicator!.getBoundingClientRect().width).toBe(48);
    expect(indicator!.getBoundingClientRect().height).toBe(48);
  });

  it('hands the color of the severity to the indicator as currentColor', () => {
    restore = setCssVariables({ '--val-progress-spinner-success-color': 'rgb(1, 2, 3)' });
    const host = render(CustomIndicatorHost).nativeElement as HTMLElement;

    expect(styleOf(host, '.dot').fill).toBe('rgb(1, 2, 3)');
  });
});
