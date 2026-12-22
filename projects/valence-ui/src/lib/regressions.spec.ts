import { Component } from '@angular/core';

import { DropdownComponent } from './components/dropdown/dropdown.component';
import { FormFieldComponent } from './components/form-field/form-field.component';
import { InputComponent } from './components/input/input.component';
import { PasswordComponent } from './components/input/password.component';
import { TextareaComponent } from './components/input/textarea.component';
import { MegaMenuComponent } from './components/mega-menu/mega-menu.component';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

@Component({
  imports: [FormFieldComponent],
  styles: '.tall { height: 44px; }',
  template: '<val-form-field><input class="val-input-native tall" /></val-form-field>',
})
class TallInputHost {}

@Component({
  imports: [InputComponent, TextareaComponent],
  template: '<val-input size="sm" /><val-textarea size="sm" /><val-textarea size="lg" />',
})
class SizesHost {}

@Component({
  imports: [InputComponent, PasswordComponent],
  template: '<val-input /><val-password />',
})
class PasswordHost {}

describe('Unconfigured applications keep their look', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    document.documentElement.classList.remove('val-theme-dark');
  });

  it('keeps the colors of the selected dropdown option whatever the brand color is', () => {
    restore = setCssVariables({ '--val-primary': 'rgb(109, 59, 255)' });
    const fixture = render(DropdownComponent, { options: [{ label: 'A', value: 1 }], value: 1 });
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.val-dropdown')!.click();
    fixture.detectChanges();

    expect(styleOf(document, '.val-dropdown-item-selected').backgroundColor).toBe('rgb(59, 130, 246)');
    fixture.destroy();
  });

  it('keeps the textarea sizes it takes from val-input', () => {
    const areas = (render(SizesHost).nativeElement as HTMLElement).querySelectorAll('.val-textarea-field');

    expect([...areas].map((area) => getComputedStyle(area).fontSize)).toEqual(['14px', '18px']);
  });

  it('lets the application set the height of a native input', () => {
    expect(styleOf(render(TallInputHost).nativeElement, 'input').height).toBe('44px');
  });

  it('keeps the input variables working next to a password field', () => {
    restore = setCssVariables({ '--val-input-height': '44px', '--val-input-radius': '12px' });
    const fields = (render(PasswordHost).nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.val-input-field');

    for (const field of Array.from(fields)) {
      field.style.transition = 'none';
      expect(getComputedStyle(field).height).toBe('44px');
      expect(getComputedStyle(field).borderTopLeftRadius).toBe('12px');
    }
  });

  it('keeps menu text readable in dark', () => {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');
    const menu = render(MegaMenuComponent).nativeElement as HTMLElement;

    expect(styleOf(menu, '.val-megamenu').color).toBe('rgb(245, 245, 245)');
  });

  it('gives a text color to what has none in dark, such as calendar days', () => {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');

    expect(getComputedStyle(document.documentElement).getPropertyValue('--text-color').trim()).not.toBe('');
    expect(getComputedStyle(document.documentElement).getPropertyValue('--val-hover-bg').trim()).not.toBe('');
  });

  it('keeps a hovered filled dropdown readable in dark', () => {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');

    expect(getComputedStyle(document.documentElement).getPropertyValue('--val-dropdown-filled-hover-bg').trim()).not.toBe('');
  });
});
