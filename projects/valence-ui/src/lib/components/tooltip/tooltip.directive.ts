import { Directive, ElementRef, HostListener, Input, OnDestroy, Renderer2, inject } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, Input as ComponentInput } from '@angular/core';

@Component({
  selector: 'val-tooltip-view',
  standalone: true,
  template: `
    <div class="val-tooltip val-elevation-2">
      {{ text }}
    </div>
  `,
  styles: [`
    .val-tooltip {
      background: var(--val-tooltip-bg, #1e293b);
      color: var(--val-tooltip-color, white);
      padding: 6px 10px;
      border-radius: 4px;
      font-size: 0.75rem;
      max-width: 250px;
      word-wrap: break-word;
      animation: val-tooltip-in 0.15s ease-out;
    }
    @keyframes val-tooltip-in {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class TooltipViewComponent {
  @ComponentInput() text: string = '';
}

let usingKeyboard = false;
let trackingInput = false;

/** One listener pair for every tooltip: tells keyboard focus from focus a script gives back. */
function trackInput() {
  if (trackingInput || typeof document === 'undefined') return;
  trackingInput = true;
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') usingKeyboard = true;
  }, true);
  document.addEventListener('pointerdown', () => (usingKeyboard = false), true);
  document.addEventListener('mousedown', () => (usingKeyboard = false), true);
}

@Directive({
  selector: '[valTooltip]',
  standalone: true
})
export class TooltipDirective implements OnDestroy {
  @Input('valTooltip') text: string = '';
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';

  private overlay = inject(Overlay);
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);
  private overlayRef: OverlayRef | null = null;
  private stopEscape: (() => void) | null = null;

  @HostListener('mouseenter')
  onMouseEnter() {
    this.show();
  }

  constructor() {
    trackInput();
  }

  /**
   * Only keyboard focus opens it. Focus that a script gives back, as after closing a drawer that a
   * click opened, would leave the tooltip open with no mouse to close it.
   */
  @HostListener('focusin')
  onFocusIn() {
    if (usingKeyboard) {
      this.show();
    }
  }

  // The mouse never leaves when the click opens a drawer or navigates, so a click closes it too.
  @HostListener('mouseleave')
  @HostListener('focusout')
  @HostListener('click')
  hide() {
    this.stopEscape?.();
    this.stopEscape = null;
    if (this.overlayRef) {
      this.overlayRef.detach();
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy() {
    this.hide();
  }

  private show() {
    if (!this.text || this.overlayRef) return;

    const positions = this.getPositions();

    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.elementRef)
      .withPositions(positions);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition()
    });

    const portal = new ComponentPortal(TooltipViewComponent);
    const componentRef = this.overlayRef.attach(portal);
    componentRef.instance.text = this.text;

    // Listening only while it is open: a listener per tooltip would run a change detection each on every Escape.
    this.stopEscape = this.renderer.listen('document', 'keydown.escape', () => this.hide());
  }

  private getPositions() {
    switch (this.tooltipPosition) {
      case 'top':
        return [{
          originX: 'center' as const,
          originY: 'top' as const,
          overlayX: 'center' as const,
          overlayY: 'bottom' as const,
          offsetY: -8
        }];
      case 'bottom':
        return [{
          originX: 'center' as const,
          originY: 'bottom' as const,
          overlayX: 'center' as const,
          overlayY: 'top' as const,
          offsetY: 8
        }];
      case 'left':
        return [{
          originX: 'start' as const,
          originY: 'center' as const,
          overlayX: 'end' as const,
          overlayY: 'center' as const,
          offsetX: -8
        }];
      case 'right':
        return [{
          originX: 'end' as const,
          originY: 'center' as const,
          overlayX: 'start' as const,
          overlayY: 'center' as const,
          offsetX: 8
        }];
      default:
        return [{
          originX: 'center' as const,
          originY: 'top' as const,
          overlayX: 'center' as const,
          overlayY: 'bottom' as const,
          offsetY: -8
        }];
    }
  }
}
