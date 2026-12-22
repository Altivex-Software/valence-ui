import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { DropdownComponent } from './dropdown.component';

describe('DropdownComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('takes its box from the dropdown variables', () => {
    restore = setCssVariables({
      '--val-dropdown-radius': '14px',
      '--val-dropdown-bg': 'rgb(1, 2, 3)',
      '--val-dropdown-border-color': 'rgb(4, 5, 6)',
      '--val-dropdown-height': '44px',
    });
    const box = styleOf(render(DropdownComponent).nativeElement, '.val-dropdown');

    expect(box.borderTopLeftRadius).toBe('14px');
    expect(box.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(box.borderTopColor).toBe('rgb(4, 5, 6)');
    expect(box.height).toBe('44px');
  });

  it('matches the inputs when only the input variables are set', () => {
    restore = setCssVariables({ '--val-input-radius': '12px', '--val-input-border-color': 'rgb(4, 5, 6)' });
    const box = styleOf(render(DropdownComponent).nativeElement, '.val-dropdown');

    expect(box.borderTopLeftRadius).toBe('12px');
    expect(box.borderTopColor).toBe('rgb(4, 5, 6)');
  });
});
