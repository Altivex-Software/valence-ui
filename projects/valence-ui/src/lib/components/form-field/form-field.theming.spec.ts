import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { setCssVariables } from '../../testing/css-variables';
import { FormFieldLabelComponent } from './form-field-label.component';
import { FormFieldComponent } from './form-field.component';

@Component({
  imports: [FormFieldComponent, FormFieldLabelComponent],
  template: `
    <val-form-field>
      <val-label>Name</val-label>
      <input class="val-input-native" />
    </val-form-field>
  `,
})
class HostComponent {}

describe('FormFieldComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  function render(variables: Record<string, string>): HTMLElement {
    restore = setCssVariables(variables);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  const styleOf = (root: HTMLElement, selector: string) => getComputedStyle(root.querySelector(selector)!);

  it('takes the box of the input from the input variables', () => {
    const root = render({
      '--val-input-radius': '14px',
      '--val-input-bg': 'rgb(1, 2, 3)',
      '--val-input-border-color': 'rgb(4, 5, 6)',
    });
    const box = styleOf(root, '.val-form-field-control-wrapper');

    expect(box.borderTopLeftRadius).toBe('14px');
    expect(box.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(box.borderTopColor).toBe('rgb(4, 5, 6)');
  });

  it('takes the text and the label of the input from the input variables', () => {
    const root = render({
      '--val-input-color': 'rgb(7, 8, 9)',
      '--val-input-font-size': '18px',
      '--val-input-label-color': 'rgb(10, 11, 12)',
      '--val-input-label-font-size': '12px',
    });

    expect(styleOf(root, 'input').color).toBe('rgb(7, 8, 9)');
    expect(styleOf(root, 'input').fontSize).toBe('18px');
    expect(styleOf(root, '.val-form-field-label').color).toBe('rgb(10, 11, 12)');
    expect(styleOf(root, '.val-form-field-label').fontSize).toBe('12px');
  });

  it('follows the primary color on focus', () => {
    const root = render({ '--val-primary': 'rgb(109, 59, 255)' });
    const box = root.querySelector<HTMLElement>('.val-form-field-control-wrapper')!;
    box.style.transition = 'none';
    root.querySelector('input')!.focus();

    expect(getComputedStyle(box).borderTopColor).toBe('rgb(109, 59, 255)');
  });
});
