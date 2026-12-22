import { Type } from '@angular/core';

import { AutoCompleteComponent } from './components/auto-complete/auto-complete.component';
import { ChipsComponent } from './components/chips/chips.component';
import { FileUploadComponent } from './components/file-upload/file-upload.component';
import { InputMaskComponent } from './components/input-mask/input-mask.component';
import { OtpComponent } from './components/input/otp.component';
import { MenubarComponent } from './components/menubar/menubar.component';
import { MultiSelectComponent } from './components/multi-select/multi-select.component';
import { SelectButtonComponent } from './components/select-button/select-button.component';
import { ToggleButtonComponent } from './components/select-button/toggle-button.component';
import { SplitterComponent } from './components/splitter/splitter.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { TreeSelectComponent } from './components/tree-select/tree-select.component';
import { TreeTableComponent } from './components/tree-table/tree-table.component';
import { setCssVariables } from './testing/css-variables';
import { render, styleOf } from './testing/render';
import { ThemeStylesComponent } from './testing/theme-styles';

interface Surface {
  component: Type<unknown>;
  /** Element that paints the surface; null means the host itself. */
  selector: string | null;
  variable: string;
  inputs?: Record<string, unknown>;
  /** Background without a theme, as it looked before the variables. */
  plain: string;
}

const WHITE = 'rgb(255, 255, 255)';

const surfaces: Surface[] = [
  { component: MultiSelectComponent, selector: '.val-multi-select', variable: '--val-multi-select-bg', plain: WHITE },
  { component: AutoCompleteComponent, selector: '.val-autocomplete-input-container', variable: '--val-autocomplete-bg', plain: WHITE },
  { component: ChipsComponent, selector: '.val-chips', variable: '--val-chips-bg', plain: WHITE },
  { component: SelectButtonComponent, selector: '.val-select-button', variable: '--val-select-button-bg', plain: 'rgb(241, 245, 249)' },
  { component: ToggleButtonComponent, selector: '.val-toggle-button', variable: '--val-toggle-button-bg', plain: WHITE },
  { component: OtpComponent, selector: '.val-otp-input', variable: '--val-otp-bg', plain: WHITE },
  { component: InputMaskComponent, selector: '.val-input-mask-container', variable: '--val-input-mask-bg', inputs: { mask: '99-99' }, plain: WHITE },
  { component: FileUploadComponent, selector: '.val-file-upload-dropzone', variable: '--val-file-upload-bg', plain: 'rgb(248, 250, 252)' },
  { component: TreeTableComponent, selector: '.val-tree-table-wrapper', variable: '--val-tree-table-bg', plain: WHITE },
  { component: TreeSelectComponent, selector: '.val-tree-select', variable: '--val-tree-select-bg', plain: WHITE },
  { component: SplitterComponent, selector: '.val-splitter', variable: '--val-splitter-bg', plain: WHITE },
  { component: ToolbarComponent, selector: null, variable: '--val-toolbar-bg', plain: WHITE },
  { component: MenubarComponent, selector: '.val-menubar', variable: '--val-menubar-bg', plain: WHITE },
];

describe('Remaining component theming', () => {
  let restore = () => {};

  afterEach(() => {
    restore();
    restore = () => {};
    document.documentElement.classList.remove('val-theme-dark');
  });

  function background({ component, selector, inputs }: Surface): string {
    const host = render(component, inputs).nativeElement as HTMLElement;
    if (selector) return styleOf(host, selector).backgroundColor;
    host.style.transition = 'none';
    return getComputedStyle(host).backgroundColor;
  }

  for (const surface of surfaces) {
    describe(surface.variable, () => {
      it('keeps the default look without a theme', () => {
        expect(background(surface)).toBe(surface.plain);
      });

      it('takes its background from the variable', () => {
        restore = setCssVariables({ [surface.variable]: 'rgb(1, 2, 3)' });

        expect(background(surface)).toBe('rgb(1, 2, 3)');
      });

      it('is not a light surface in dark', () => {
        render(ThemeStylesComponent);
        document.documentElement.classList.add('val-theme-dark');

        const channels = background(surface).match(/\d+/g)!.slice(0, 3).map(Number);
        expect(Math.max(...channels)).toBeLessThan(100);
      });
    });
  }
});
