import { TestBed } from '@angular/core/testing';

import { setCssVariables } from '../../testing/css-variables';
import { InputComponent } from './input.component';

describe('InputComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('takes its box from the input variables', () => {
    restore = setCssVariables({
      '--val-input-radius': '14px',
      '--val-input-height': '44px',
      '--val-input-bg': 'rgb(1, 2, 3)',
      '--val-input-border-color': 'rgb(4, 5, 6)',
      '--val-input-color': 'rgb(7, 8, 9)',
    });
    const fixture = TestBed.createComponent(InputComponent);
    fixture.detectChanges();
    const field = getComputedStyle(fixture.nativeElement.querySelector('input'));

    expect(field.borderTopLeftRadius).toBe('14px');
    expect(field.height).toBe('44px');
    expect(field.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(field.borderTopColor).toBe('rgb(4, 5, 6)');
    expect(field.color).toBe('rgb(7, 8, 9)');
  });
});
