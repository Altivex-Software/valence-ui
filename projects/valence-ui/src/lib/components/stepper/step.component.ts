import { Component, input, TemplateRef, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'val-step',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-template #stepContent>
      <ng-content></ng-content>
    </ng-template>
  `,
  styles: []
})
export class StepComponent {
  label = input.required<string>();
  optional = input<boolean>(false);
  editable = input<boolean>(true);
  completed = input<boolean>(false);
  /** The step cannot be chosen: its header says so and the arrow keys skip it. */
  disabled = input<boolean>(false);
  /** A short line under the label, such as the state of the step. */
  hint = input<string | undefined>(undefined);

  content = viewChild.required<TemplateRef<any>>('stepContent');
}
