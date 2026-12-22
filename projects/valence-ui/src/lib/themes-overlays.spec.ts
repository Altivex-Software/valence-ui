import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ConfirmPopupComponent } from './components/confirm-popup/confirm-popup.component';
import { ContextMenuComponent } from './components/context-menu/context-menu.component';
import { PopoverComponent } from './components/popover/popover.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

interface Overlay {
  component: Type<unknown>;
  panel: string;
  variable: string;
  inputs?: Record<string, unknown>;
  /** Target to click, or right-click, so the panel opens. */
  trigger?: string;
  /** Opens panels that have no target of their own. */
  open?: (component: unknown) => void;
}

const overlays: Overlay[] = [
  { component: SidebarComponent, panel: '.val-sidebar', variable: '--val-sidebar-bg', inputs: { visible: true } },
  { component: PopoverComponent, panel: '.val-popover-panel', variable: '--val-popover-bg', trigger: '.val-popover-target' },
  { component: ConfirmPopupComponent, panel: '.val-confirm-popup-panel', variable: '--val-confirm-popup-bg', trigger: '.val-confirm-popup-target' },
  { component: ContextMenuComponent, panel: '.val-context-menu-panel', variable: '--val-context-menu-bg', open: (menu) => (menu as ContextMenuComponent).show(new MouseEvent('contextmenu')) },
];

describe('Overlay panel theming', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
    document.documentElement.classList.remove('val-theme-dark');
    TestBed.resetTestingModule();
  });

  function background({ component, panel, inputs, trigger, open }: Overlay): string {
    const fixture = render(component, inputs);
    if (trigger) (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(trigger)!.click();
    open?.(fixture.componentInstance);
    fixture.detectChanges();
    return styleOf(document, panel).backgroundColor;
  }

  for (const overlay of overlays) {
    describe(overlay.variable, () => {
      it('stays white without a theme', () => {
        expect(background(overlay)).toBe('rgb(255, 255, 255)');
      });

      it('takes its background from the variable', () => {
        restore = setCssVariables({ [overlay.variable]: 'rgb(1, 2, 3)' });

        expect(background(overlay)).toBe('rgb(1, 2, 3)');
      });

      it('is dark in the dark theme', () => {
        render(ThemeStylesComponent);
        document.documentElement.classList.add('val-theme-dark');

        expect(background(overlay)).toBe('rgb(28, 28, 30)');
      });
    });
  }
});
