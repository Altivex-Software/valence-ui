import { TestBed } from '@angular/core/testing';

import { BadgeComponent } from './components/badge/badge.component';
import { InputSwitchComponent } from './components/input-switch/input-switch.component';
import { TextareaComponent } from './components/input/textarea.component';
import { TreeComponent } from './components/tree/tree.component';
import { contrast } from './testing/contrast';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

describe('Variables of the remaining components', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
    document.documentElement.classList.remove('val-theme-dark');
    TestBed.resetTestingModule();
  });

  function dark(): void {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');
  }

  const element = <T>(component: new (...args: never[]) => T, inputs: Record<string, unknown> = {}) =>
    render(component as never, inputs).nativeElement as HTMLElement;

  const track = () => styleOf(element(InputSwitchComponent), '.val-input-switch').backgroundColor;
  const tree = () => styleOf(element(TreeComponent), '.val-tree').backgroundColor;
  const textarea = () => styleOf(element(TextareaComponent), '.val-textarea-field').backgroundColor;

  it('keeps the default look without a theme', () => {
    expect(track()).toBe('rgb(203, 213, 225)');
    expect(tree()).toBe('rgb(255, 255, 255)');
    expect(textarea()).toBe('rgb(255, 255, 255)');
  });

  it('takes colors from the new variables', () => {
    restore = setCssVariables({
      '--val-switch-bg': 'rgb(1, 2, 3)',
      '--val-tree-bg': 'rgb(4, 5, 6)',
      '--val-textarea-bg': 'rgb(7, 8, 9)',
    });

    expect(track()).toBe('rgb(1, 2, 3)');
    expect(tree()).toBe('rgb(4, 5, 6)');
    expect(textarea()).toBe('rgb(7, 8, 9)');
  });

  it('darkens neutral surfaces in dark', () => {
    dark();

    expect(track()).toBe('rgb(72, 72, 74)');
    expect(tree()).toBe('rgb(28, 28, 30)');
  });

  it('keeps the dark text of the warning badge, which sits on yellow', () => {
    restore = setCssVariables({ '--val-warning': '#ffc107' });
    dark();
    const badge = element(BadgeComponent, { value: '1', severity: 'warning' });
    badge.style.transition = 'none';
    const style = getComputedStyle(badge);

    expect(contrast(style.color, '#ffc107')).toBeGreaterThan(4.5);
  });
});
