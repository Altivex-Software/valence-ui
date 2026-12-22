import { setCssVariables } from '../../testing/css-variables';
import { render, styleOf } from '../../testing/render';
import { TagComponent } from './tag.component';

describe('TagComponent theming', () => {
  let restore = () => {};

  afterEach(() => restore());

  it('keeps the default look when no variable is set', () => {
    const tag = styleOf(render(TagComponent, { value: 'x', severity: 'success' }).nativeElement, '.val-tag');

    expect(tag.backgroundColor).toBe('rgb(240, 253, 244)');
    expect(tag.color).toBe('rgb(21, 128, 61)');
    expect(tag.borderTopLeftRadius).toBe('6px');
  });

  it('takes its shape and severity colors from variables', () => {
    restore = setCssVariables({
      '--val-tag-radius': '2px',
      '--val-tag-font-size': '11px',
      '--val-tag-success-bg': 'rgb(1, 2, 3)',
      '--val-tag-success-color': 'rgb(4, 5, 6)',
    });
    const tag = styleOf(render(TagComponent, { value: 'x', severity: 'success' }).nativeElement, '.val-tag');

    expect(tag.borderTopLeftRadius).toBe('2px');
    expect(tag.fontSize).toBe('11px');
    expect(tag.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(tag.color).toBe('rgb(4, 5, 6)');
  });
});
