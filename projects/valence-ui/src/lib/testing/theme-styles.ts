import { Component, ViewEncapsulation } from '@angular/core';

/** Loads the shipped theme files into the test document. They only apply under their class. */
@Component({
  template: '',
  styleUrls: ['../themes/val/light.scss', '../themes/val/dark.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ThemeStylesComponent {}
