import { Component } from '@angular/core';

import { ValCardBodyDirective, CardComponent } from './components/card/card.component';
import { CheckboxComponent } from './components/checkbox/checkbox.component';
import { PaginatorComponent } from './components/paginator/paginator.component';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

@Component({
  imports: [CardComponent, ValCardBodyDirective],
  template: '<val-card><div valCardBody>Body</div></val-card>',
})
class CardHost {}

const DARK_SURFACE = 'rgb(28, 28, 30)';
const LIGHT_TEXT = 'rgb(245, 245, 245)';

describe('Card, checkbox and paginator themes', () => {
  afterEach(() => document.documentElement.classList.remove('val-theme-dark'));

  function dark(): void {
    render(ThemeStylesComponent);
    document.documentElement.classList.add('val-theme-dark');
  }

  const card = () => render(CardHost).nativeElement as HTMLElement;
  const checkbox = () => render(CheckboxComponent, { label: 'Accept' }).nativeElement as HTMLElement;
  const paginator = () =>
    render(PaginatorComponent, { totalRecords: 100, rows: 10 }).nativeElement as HTMLElement;

  it('keeps the default look without a theme', () => {
    expect(styleOf(card(), '.val-card__front').backgroundColor).toBe('rgb(255, 255, 255)');
    const box = checkbox();
    expect(styleOf(box, '.val-checkbox-box').backgroundColor).toBe('rgb(255, 255, 255)');
    expect(styleOf(box, '.val-checkbox-label').color).toBe('rgb(51, 65, 85)');
    const pages = paginator();
    expect(styleOf(pages, '.val-paginator').backgroundColor).toBe('rgb(248, 250, 252)');
    expect(styleOf(pages, '.val-paginator-page-active').color).toBe('rgb(59, 130, 246)');
  });

  it('shows the card text on a dark surface', () => {
    dark();
    const element = card();

    expect(styleOf(element, '.val-card__front').backgroundColor).toBe(DARK_SURFACE);
    expect(styleOf(element, '.val-card__body').color).toBe(LIGHT_TEXT);
  });

  it('shows the checkbox label in dark', () => {
    dark();
    const element = checkbox();

    expect(styleOf(element, '.val-checkbox-label').color).toBe(LIGHT_TEXT);
    expect(styleOf(element, '.val-checkbox-box').backgroundColor).toBe(DARK_SURFACE);
  });

  it('leaves no light strip behind the paginator in dark', () => {
    dark();

    expect(styleOf(paginator(), '.val-paginator').backgroundColor).toBe(DARK_SURFACE);
  });
});
