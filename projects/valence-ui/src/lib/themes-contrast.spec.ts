import { TestBed } from '@angular/core/testing';

import { FileUploadComponent } from './components/file-upload/file-upload.component';
import { MultiSelectComponent } from './components/multi-select/multi-select.component';
import { contrast, rgb } from './testing/contrast';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';
import './components/context-menu/context-menu.component';

const READABLE = 4.5;

describe('Readable text and states in themes', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
    document.documentElement.classList.remove('val-theme-dark', 'val-theme-light');
    TestBed.resetTestingModule();
  });

  function theme(name: 'light' | 'dark'): void {
    render(ThemeStylesComponent);
    document.documentElement.classList.add(`val-theme-${name}`);
  }

  function openMultiSelect(): HTMLElement {
    const fixture = render(MultiSelectComponent, {
      options: [{ label: 'One', value: 1 }],
      value: [1],
    });
    fixture.componentInstance.toggle();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  /** A variable resolved by the browser, as a background color. */
  function resolved(variable: string): string {
    const probe = document.body.appendChild(document.createElement('div'));
    probe.style.background = `var(${variable})`;
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return color;
  }

  it('reads the selected chip and option of the multi select in dark', () => {
    theme('dark');
    restore = setCssVariables({ '--val-primary': '#0066ff' });
    openMultiSelect();

    for (const selector of ['.val-chip', '.val-multi-select-item-selected']) {
      const style = styleOf(document, selector);
      expect(contrast(style.color, style.backgroundColor)).withContext(selector).toBeGreaterThan(READABLE);
    }
  });

  it('keeps the multi select selection in the brand color without a theme', () => {
    restore = setCssVariables({ '--val-primary': 'rgb(1, 2, 3)' });
    openMultiSelect();

    expect(styleOf(document, '.val-chip').color).toBe('rgb(1, 2, 3)');
    expect(styleOf(document, '.val-multi-select-item-selected').color).toBe('rgb(1, 2, 3)');
  });

  it('reads the hovered danger option of the context menu in dark', () => {
    theme('dark');

    const text = resolved('--val-context-menu-danger-hover-color');
    const background = resolved('--val-context-menu-danger-hover-bg');
    expect(contrast(text, background)).toBeGreaterThan(READABLE);
  });

  it('shows an uploaded file as a neutral row in dark', () => {
    theme('dark');
    const fixture = render(FileUploadComponent);
    fixture.componentInstance.files.set([new File(['x'], 'a.txt')]);
    fixture.detectChanges();

    const row = styleOf(fixture.nativeElement, '.val-file-upload-item');
    const [red, green, blue] = rgb(row.backgroundColor);
    expect(blue - red).toBeLessThan(10);
    expect(green).toBeLessThan(100);
  });

  it('lets the light theme colors reach the newer components', () => {
    theme('light');
    restore = setCssVariables({ '--val-bg-color': 'rgb(1, 2, 3)' });

    expect(styleOf(openMultiSelect(), '.val-multi-select').backgroundColor).toBe('rgb(1, 2, 3)');
  });
});
