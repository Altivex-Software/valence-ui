import { AlertComponent } from './components/alert/alert.component';
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';
import { ProgressSpinnerComponent } from './components/progress-spinner/progress-spinner.component';
import { SkeletonComponent } from './components/skeleton/skeleton.component';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

describe('Alert, progress bar, spinner and skeleton theming', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
    document.documentElement.classList.remove('val-theme-dark', 'val-theme-light');
  });

  function theme(name: 'light' | 'dark'): void {
    render(ThemeStylesComponent);
    document.documentElement.classList.add(`val-theme-${name}`);
  }

  // The alert host is the element that carries the colors, so style its parent's child.
  const alert = (inputs: Record<string, unknown> = {}) => {
    const host = render(AlertComponent, { severity: 'success', ...inputs }).nativeElement as HTMLElement;
    host.style.transition = 'none';
    return getComputedStyle(host);
  };
  const bar = () => render(ProgressBarComponent, { value: 50 }).nativeElement as HTMLElement;
  const spinner = () => render(ProgressSpinnerComponent).nativeElement as HTMLElement;
  const skeleton = () => {
    const host = render(SkeletonComponent).nativeElement as HTMLElement;
    return getComputedStyle(host);
  };

  it('keeps the default look when no variable is set', () => {
    const flat = alert();
    expect(flat.backgroundColor).toBe('rgba(34, 197, 94, 0.1)');
    expect(flat.color).toBe('rgb(21, 128, 61)');
    const progress = bar();
    expect(styleOf(progress, '.val-progress-bar').backgroundColor).toBe('rgb(226, 232, 240)');
    expect(styleOf(progress, '.val-progress-bar-value').backgroundColor).toBe('rgb(59, 130, 246)');
    expect(styleOf(spinner(), '.val-progress-spinner-circle').stroke).toBe('rgb(59, 130, 246)');
    expect(skeleton().backgroundColor).toBe('rgb(226, 232, 240)');
  });

  it('takes its colors and shape from variables', () => {
    restore = setCssVariables({
      '--val-alert-radius': '2px',
      '--val-alert-success-bg': 'rgb(1, 2, 3)',
      '--val-alert-success-text': 'rgb(4, 5, 6)',
      '--val-progress-bar-bg': 'rgb(7, 8, 9)',
      '--val-progress-bar-primary-color': 'rgb(10, 11, 12)',
      '--val-progress-spinner-primary-color': 'rgb(13, 14, 15)',
      '--val-skeleton-bg': 'rgb(16, 17, 18)',
    });

    const flat = alert();
    expect(flat.borderTopLeftRadius).toBe('2px');
    expect(flat.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(flat.color).toBe('rgb(4, 5, 6)');
    const progress = bar();
    expect(styleOf(progress, '.val-progress-bar').backgroundColor).toBe('rgb(7, 8, 9)');
    expect(styleOf(progress, '.val-progress-bar-value').backgroundColor).toBe('rgb(10, 11, 12)');
    expect(styleOf(spinner(), '.val-progress-spinner-circle').stroke).toBe('rgb(13, 14, 15)');
    expect(skeleton().backgroundColor).toBe('rgb(16, 17, 18)');
  });

  it('darkens the surfaces and lightens the alert text in dark', () => {
    theme('dark');

    expect(alert().color).not.toBe('rgb(21, 128, 61)');
    expect(styleOf(bar(), '.val-progress-bar').backgroundColor).toBe('rgb(58, 58, 60)');
    expect(skeleton().backgroundColor).toBe('rgb(58, 58, 60)');
  });

  it('follows the brand color once a theme is loaded', () => {
    theme('light');
    restore = setCssVariables({ '--val-primary': 'rgb(109, 59, 255)' });

    expect(styleOf(bar(), '.val-progress-bar-value').backgroundColor).toBe('rgb(109, 59, 255)');
    expect(styleOf(spinner(), '.val-progress-spinner-circle').stroke).toBe('rgb(109, 59, 255)');
  });
});
