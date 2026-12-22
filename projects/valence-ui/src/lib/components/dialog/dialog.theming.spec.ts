import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { DialogComponent } from './dialog.component';

describe('DialogComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('takes its mask, box and title from variables', () => {
    restore = setCssVariables({
      '--val-dialog-mask-bg': 'rgb(1, 2, 3)',
      '--val-dialog-bg': 'rgb(4, 5, 6)',
      '--val-dialog-radius': '16px',
      '--val-dialog-title-color': 'rgb(7, 8, 9)',
    });
    const root: HTMLElement = render(DialogComponent, { visible: true }).nativeElement;

    expect(styleOf(root, '.val-dialog-mask').backgroundColor).toBe('rgb(1, 2, 3)');
    expect(styleOf(root, '.val-dialog').backgroundColor).toBe('rgb(4, 5, 6)');
    expect(styleOf(root, '.val-dialog').borderTopLeftRadius).toBe('16px');
    expect(styleOf(root, '.val-dialog-title').color).toBe('rgb(7, 8, 9)');
  });
});
