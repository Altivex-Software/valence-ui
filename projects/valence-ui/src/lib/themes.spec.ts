import { TestBed } from '@angular/core/testing';

import { DialogComponent } from './components/dialog/dialog.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { TagComponent } from './components/tag/tag.component';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

describe('Valence themes', () => {
  const root = document.documentElement;
  let restore = () => {};

  afterEach(() => {
    restore();
    root.classList.remove('val-theme-light', 'val-theme-dark');
  });

  function apply(theme: 'light' | 'dark'): void {
    render(ThemeStylesComponent);
    root.classList.add(`val-theme-${theme}`);
  }

  const dialog = () => render(DialogComponent, { visible: true }).nativeElement as HTMLElement;

  it('paints the surfaces of the components in dark', () => {
    apply('dark');
    const element = dialog();

    expect(styleOf(element, '.val-dialog').backgroundColor).toBe('rgb(28, 28, 30)');
    expect(styleOf(element, '.val-dialog-title').color).toBe('rgb(245, 245, 245)');
  });

  it('paints the surfaces of the components in light', () => {
    apply('light');

    // The default title is another color, so this fails without the theme.
    expect(styleOf(dialog(), '.val-dialog-title').color).toBe('rgb(55, 65, 81)');
  });

  it('moves every component when a base color changes', () => {
    apply('dark');
    restore = setCssVariables({ '--val-bg-color': 'rgb(1, 2, 3)' });

    expect(styleOf(dialog(), '.val-dialog').backgroundColor).toBe('rgb(1, 2, 3)');
    expect(styleOf(render(DropdownComponent).nativeElement, '.val-dropdown').backgroundColor).toBe('rgb(1, 2, 3)');
  });

  it('keeps the brand color of the application', () => {
    restore = setCssVariables({ '--val-primary': 'rgb(109, 59, 255)' });
    apply('dark');

    expect(getComputedStyle(root).getPropertyValue('--val-primary').trim()).toBe('rgb(109, 59, 255)');
  });

  it('keeps tags readable in dark', () => {
    apply('dark');
    const tag = styleOf(render(TagComponent, { value: 'x', severity: 'success' }).nativeElement, '.val-tag');

    expect(tag.backgroundColor).not.toBe('rgb(240, 253, 244)');
  });

  afterAll(() => TestBed.resetTestingModule());
});
