import { Component, ViewEncapsulation } from '@angular/core';

import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

@Component({
  template: '<div class="val-bg-light">Box</div>',
  styleUrls: ['./styles/_utilities.scss'],
  encapsulation: ViewEncapsulation.None,
})
class BoxHost {}

describe('Utility classes and themes', () => {
  afterEach(() => document.documentElement.classList.remove('val-theme-dark'));

  const box = () => styleOf(render(BoxHost).nativeElement as HTMLElement, '.val-bg-light');

  it('keeps the light background without a theme', () => {
    expect(box().backgroundColor).toBe('rgb(248, 249, 250)');
  });

  it('darkens the light background so light text stays readable', () => {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');

    expect(box().backgroundColor).toBe('rgb(44, 44, 46)');
  });
});
