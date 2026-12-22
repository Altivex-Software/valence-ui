import { TestBed } from '@angular/core/testing';

import { BlockUIComponent } from './components/block-ui/block-ui.component';
import { InputSwitchComponent } from './components/input-switch/input-switch.component';
import { KnobComponent } from './components/input/knob.component';
import { PasswordComponent } from './components/input/password.component';
import { contrast, rgb } from './testing/contrast';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

describe('States and shared variables in themes', () => {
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

  function resolved(variable: string): string {
    const probe = document.body.appendChild(document.createElement('div'));
    probe.style.background = `var(${variable})`;
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return color;
  }

  it('keeps the off switch and the timeline line visible in light', () => {
    theme('light');

    const track = styleOf(render(InputSwitchComponent).nativeElement, '.val-input-switch').backgroundColor;
    expect(track).toBe('rgb(209, 213, 219)');
    expect(resolved('--val-timeline-event-connector-bg')).toBe('rgb(209, 213, 219)');
  });

  it('lets the blocked content show through the overlay', () => {
    theme('light');

    const probe = resolved('--val-block-ui-overlay-bg');
    expect(probe).toMatch(/0\.75/);
  });

  for (const [text, background] of [
    ['--val-tree-node-selected-color', '--val-tree-node-selected-bg'],
    ['--val-panel-menu-item-active-color', '--val-panel-menu-item-active-bg'],
    ['--val-panel-menu-item-hover-color', '--val-panel-menu-item-hover-bg'],
    ['--val-panel-menu-header-hover-color', '--val-panel-menu-header-hover-bg'],
    ['--val-mega-menu-item-hover-color', '--val-mega-menu-item-hover-bg'],
    ['--val-mega-menu-sublink-hover-color', '--val-mega-menu-sublink-hover-bg'],
  ]) {
    it(`reads ${text} in dark`, () => {
      theme('dark');

      expect(contrast(resolved(text), resolved(background))).toBeGreaterThan(4.5);
    });
  }

  it('darkens the knob track, which is set inline', () => {
    theme('dark');

    const track = styleOf(render(KnobComponent).nativeElement, '.val-knob-track').stroke;
    expect(Math.max(...rgb(track))).toBeLessThan(100);
  });

  it('names the label of the inputs that share classes with one variable', () => {
    restore = setCssVariables({ '--val-input-label-color': 'rgb(1, 2, 3)' });
    const password = render(PasswordComponent, { label: 'Password' }).nativeElement as HTMLElement;

    expect(styleOf(password, '.val-input-label').color).toBe('rgb(1, 2, 3)');
  });
});
