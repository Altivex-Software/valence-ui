import { TestBed } from '@angular/core/testing';

import { ToastService } from '../../services/toast.service';
import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { ToastComponent } from './toast.component';

describe('ToastComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  function show(): HTMLElement {
    const fixture = render(ToastComponent);
    TestBed.inject(ToastService).add({ severity: 'success', summary: 'Saved', detail: 'Done', sticky: true });
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('takes its box and texts from variables', () => {
    restore = setCssVariables({
      '--val-toast-width': '360px',
      '--val-toast-bg': 'rgb(1, 2, 3)',
      '--val-toast-radius': '12px',
      '--val-toast-detail-color': 'rgb(4, 5, 6)',
      '--val-toast-success-color': 'rgb(7, 8, 9)',
    });
    const root = show();

    expect(styleOf(root, '.val-toast-container').width).toBe('360px');
    expect(styleOf(root, '.val-toast-item').backgroundColor).toBe('rgb(1, 2, 3)');
    expect(styleOf(root, '.val-toast-item').borderTopLeftRadius).toBe('12px');
    expect(styleOf(root, '.val-toast-item').borderLeftColor).toBe('rgb(7, 8, 9)');
    expect(styleOf(root, '.val-toast-summary').color).toBe('rgb(7, 8, 9)');
    expect(styleOf(root, '.val-toast-detail').color).toBe('rgb(4, 5, 6)');
  });
});
