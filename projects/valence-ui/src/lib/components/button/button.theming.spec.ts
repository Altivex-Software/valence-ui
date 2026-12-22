import { TestBed } from '@angular/core/testing';

import { setCssVariables } from '../../testing/css-variables';
import { ButtonComponent, ButtonVariant } from './button.component';

describe('ButtonComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  function styleOf(variables: Record<string, string>, variant: ButtonVariant = 'primary'): CSSStyleDeclaration {
    restore = setCssVariables({ '--val-primary': 'rgb(0, 102, 255)', ...variables });
    const fixture = TestBed.createComponent(ButtonComponent);
    fixture.componentRef.setInput('variant', variant);
    fixture.componentRef.setInput('size', 'md');
    fixture.detectChanges();
    return getComputedStyle(fixture.nativeElement);
  }

  it('keeps the default look when no component variable is set', () => {
    const style = styleOf({ '--radius-sm': '4px' });

    expect(style.backgroundColor).toBe('rgb(0, 102, 255)');
    expect(style.borderTopLeftRadius).toBe('4px');
    expect(style.height).toBe('40px');
  });

  it('takes its shape from the button variables', () => {
    const style = styleOf({
      '--val-button-radius': '20px',
      '--val-button-height-md': '44px',
      '--val-button-font-size-md': '18px',
      '--val-button-font-weight': '700',
    });

    expect(style.borderTopLeftRadius).toBe('20px');
    expect(style.height).toBe('44px');
    expect(style.fontSize).toBe('18px');
    expect(style.fontWeight).toBe('700');
  });

  it('takes the colors of a variant from its variables', () => {
    const style = styleOf({
      '--val-button-primary-bg': 'rgb(1, 2, 3)',
      '--val-button-primary-color': 'rgb(4, 5, 6)',
    });

    expect(style.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(style.color).toBe('rgb(4, 5, 6)');
  });

  it('takes the border and text of an outline variant from its variables', () => {
    const style = styleOf(
      {
        '--val-button-outline-primary-border': 'rgb(7, 8, 9)',
        '--val-button-outline-primary-color': 'rgb(10, 11, 12)',
      },
      'outline-primary',
    );

    expect(style.borderTopColor).toBe('rgb(7, 8, 9)');
    expect(style.color).toBe('rgb(10, 11, 12)');
  });
});
