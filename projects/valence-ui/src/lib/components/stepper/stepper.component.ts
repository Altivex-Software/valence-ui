import { Component, contentChildren, input, signal, computed, model, output, inject, ElementRef } from '@angular/core';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { StepComponent } from './step.component';
import { IconComponent } from '../icon/icon.component';

const NEXT_KEYS = { horizontal: 'ArrowRight', vertical: 'ArrowDown' } as const;
const PREVIOUS_KEYS = { horizontal: 'ArrowLeft', vertical: 'ArrowUp' } as const;

let nextId = 0;

/**
 * Steps of a flow. With its panel, the headers are a tab list (WAI-ARIA tabs): one Tab stop, the arrow keys, Home and
 * End move the focus, and Enter or Space choose the step. Without it (`showPanel` false) it is a list of steps for a
 * flow whose content lives elsewhere, such as one page per step: each header is a button and the current one has
 * `aria-current="step"`.
 */
@Component({
  selector: 'val-stepper',
  standalone: true,
  imports: [CommonModule, NgTemplateOutlet, IconComponent],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
  host: {
    '[class.val-stepper]': 'true',
    '[class.val-stepper--vertical]': 'orientation() === "vertical"',
    '[class.val-stepper--horizontal]': 'orientation() === "horizontal"',
    '[class.val-stepper--no-panel]': '!showPanel()'
  },
  animations: [
    trigger('stepAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('0.3s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        style({ position: 'absolute', top: 0, left: 0, width: '100%' }),
        animate('0.2s ease-in', style({ opacity: 0, transform: 'translateX(-20px)' }))
      ])
    ])
  ]
})
export class StepperComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  orientation = input<'horizontal' | 'vertical'>('horizontal');
  linear = input<boolean>(true);
  headerNavigation = input<boolean>(true); // Controls whether step headers are clickable
  /** With true, choosing a header only emits `stepSelect`: whoever uses the stepper changes `selectedIndex`. */
  manualSelection = input<boolean>(false);
  /** With false, only the headers are drawn, as a list of steps; the content of each step is not shown. */
  showPanel = input<boolean>(true);
  /** Names the tab list, or the navigation without the panel. */
  ariaLabel = input<string | undefined>(undefined);
  /** The text under an optional step. */
  optionalLabel = input<string>('Optional');

  steps = contentChildren(StepComponent);

  // Active step index; two-way with [(selectedIndex)].
  selectedIndex = model(0);
  /** A header was chosen by click, Enter or Space, and the step may be chosen. */
  stepSelect = output<number>();

  /** The header that takes the Tab stop while the arrow keys move the focus. */
  protected readonly focusedIndex = signal<number | null>(null);
  protected readonly baseId = `val-stepper-${nextId++}`;

  activeStep = computed(() => {
    const steps = this.steps();
    return steps[this.selectedIndex()];
  });

  isFirst = computed(() => this.selectedIndex() === 0);
  isLast = computed(() => this.selectedIndex() === this.steps().length - 1);

  next() {
    if (!this.isLast()) {
      this.selectedIndex.update(i => i + 1);
    }
  }

  previous() {
    if (!this.isFirst()) {
      this.selectedIndex.update(i => i - 1);
    }
  }

  reset() {
    this.selectedIndex.set(0);
  }

  /**
   * A step can be chosen unless it is disabled. In linear mode a later step also needs every step before it
   * completed, so no step is skipped; going back is always allowed.
   */
  canSelect(index: number): boolean {
    const steps = this.steps();
    if (!steps[index] || steps[index].disabled()) {
      return false;
    }
    if (!this.linear() || index <= this.selectedIndex()) {
      return true;
    }
    return steps.slice(0, index).every((step, i) => step.completed() || i === index);
  }

  headerId(index: number): string {
    return `${this.baseId}-header-${index}`;
  }

  panelId(index: number): string {
    return `${this.baseId}-panel-${index}`;
  }

  /** In the tab list only one header is in the Tab order; in a list of steps, every one is. */
  tabIndexOf(index: number): number {
    if (!this.showPanel()) {
      return 0;
    }
    return index === (this.focusedIndex() ?? this.selectedIndex()) ? 0 : -1;
  }

  // Handler for header clicks
  onStepClick(index: number) {
    if (!this.headerNavigation() || !this.canSelect(index)) {
      // If header navigation is disabled, ignore clicks.
      // This is useful for strict linear flows or read-only views.
      return;
    }
    this.stepSelect.emit(index);
    if (!this.manualSelection()) {
      this.focusedIndex.set(null);
      this.selectedIndex.set(index);
    }
  }

  setIndex(index: number) {
    if (this.canSelect(index)) {
      this.selectedIndex.set(index);
    }
  }

  /** Arrows, Home and End move the focus between the headers that can be chosen, wrapping at the ends. */
  onHeaderKeydown(event: KeyboardEvent, index: number) {
    const target = this.targetOf(event.key, index);
    if (target === null) {
      return;
    }
    event.preventDefault();
    this.focusedIndex.set(target);
    this.host.nativeElement.querySelectorAll<HTMLElement>('.val-stepper__step-header')[target]?.focus();
  }

  private targetOf(key: string, index: number): number | null {
    const open = this.steps().map((_, i) => i).filter(i => this.canSelect(i) || i === index);
    const at = open.indexOf(index);
    switch (key) {
      case NEXT_KEYS[this.orientation()]:
        return open[(at + 1) % open.length];
      case PREVIOUS_KEYS[this.orientation()]:
        return open[(at - 1 + open.length) % open.length];
      case 'Home':
        return open[0];
      case 'End':
        return open[open.length - 1];
      default:
        return null;
    }
  }
}
