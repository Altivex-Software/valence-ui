import { Component, signal } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';

import { render } from '../../testing/render';
import { StepComponent } from './step.component';
import { StepperComponent } from './stepper.component';

@Component({
  imports: [StepperComponent, StepComponent],
  template: `
    <val-stepper
      ariaLabel="Pasos del pedido"
      [orientation]="orientation()"
      [linear]="linear()"
      [manualSelection]="manual()"
      [showPanel]="panel()"
      [headerNavigation]="navigation()"
      [(selectedIndex)]="selected"
      (stepSelect)="chosen.push($event)"
    >
      <val-step label="Datos" [completed]="firstDone()" hint="Completo"><p class="one">Uno</p></val-step>
      <val-step label="Pago" [disabled]="payDisabled()" [optional]="true"><div class="two" style="height: 300px">Dos</div></val-step>
      <val-step label="Confirmar"><p>Tres</p></val-step>
    </val-stepper>
  `,
})
class Host {
  readonly orientation = signal<'horizontal' | 'vertical'>('horizontal');
  readonly linear = signal(false);
  readonly manual = signal(false);
  readonly panel = signal(true);
  readonly payDisabled = signal(false);
  readonly firstDone = signal(true);
  readonly navigation = signal(true);
  selected = 0;
  readonly chosen: number[] = [];
}

describe('StepperComponent', () => {
  let fixture: ComponentFixture<Host>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const headers = (): HTMLButtonElement[] => [...root().querySelectorAll<HTMLButtonElement>('.val-stepper__step-header')];
  const key = (target: HTMLElement, name: string): void => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  };
  const open = (changes: (host: Host) => void = () => {}): void => {
    fixture = render(Host);
    changes(fixture.componentInstance);
    fixture.detectChanges();
  };

  it('draws each step header as a button in a labelled tab list, tied to its panel', () => {
    open();
    const list = root().querySelector('[role="tablist"]')!;
    const panel = root().querySelector<HTMLElement>('[role="tabpanel"]')!;

    expect(list.getAttribute('aria-label')).toBe('Pasos del pedido');
    expect(headers().map((header) => header.tagName)).toEqual(['BUTTON', 'BUTTON', 'BUTTON']);
    expect(headers().map((header) => header.getAttribute('role'))).toEqual(['tab', 'tab', 'tab']);
    expect(headers().map((header) => header.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(headers()[0].getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(headers()[0].id);
  });

  it('keeps only the selected header in the Tab order', () => {
    open();

    expect(headers().map((header) => header.tabIndex)).toEqual([0, -1, -1]);
  });

  it('moves the focus with the arrows, Home and End, and selects with Enter or Space as a button does', () => {
    open();
    headers()[0].focus();

    key(headers()[0], 'ArrowRight');
    expect(document.activeElement).toBe(headers()[1]);
    expect(headers().map((header) => header.tabIndex)).toEqual([-1, 0, -1]);
    key(headers()[1], 'End');
    expect(document.activeElement).toBe(headers()[2]);
    key(headers()[2], 'ArrowRight');
    expect(document.activeElement).toBe(headers()[0]);
    key(headers()[0], 'ArrowLeft');
    expect(document.activeElement).toBe(headers()[2]);
    key(headers()[2], 'Home');
    expect(document.activeElement).toBe(headers()[0]);
    expect(fixture.componentInstance.selected).toBe(0);

    headers()[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe(1);
    expect(fixture.componentInstance.chosen).toEqual([1]);
  });

  it('uses the up and down arrows when vertical', () => {
    open((host) => host.orientation.set('vertical'));
    headers()[0].focus();

    key(headers()[0], 'ArrowDown');
    expect(document.activeElement).toBe(headers()[1]);
    key(headers()[1], 'ArrowUp');
    expect(document.activeElement).toBe(headers()[0]);
  });

  it('skips a disabled step with the arrows and does not select it', () => {
    open((host) => host.payDisabled.set(true));
    headers()[0].focus();

    expect(headers()[1].getAttribute('aria-disabled')).toBe('true');
    key(headers()[0], 'ArrowRight');
    expect(document.activeElement).toBe(headers()[2]);

    headers()[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe(0);
    expect(fixture.componentInstance.chosen).toEqual([]);
  });

  it('in linear mode opens a later step only when every step before it is completed', () => {
    open((host) => host.linear.set(true));

    expect(headers().map((header) => header.getAttribute('aria-disabled'))).toEqual(['false', 'false', 'true']);
    headers()[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe(0);
  });

  it('in linear mode does not skip the current step while it is not completed', () => {
    open((host) => {
      host.linear.set(true);
      host.firstDone.set(false);
    });

    expect(headers().map((header) => header.getAttribute('aria-disabled'))).toEqual(['false', 'true', 'true']);
    headers()[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe(0);
  });

  it('in linear mode always lets the person go back', () => {
    open((host) => {
      host.linear.set(true);
      host.firstDone.set(false);
      host.selected = 2;
    });

    expect(headers().map((header) => header.getAttribute('aria-disabled'))).toEqual(['false', 'false', 'false']);
    headers()[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe(0);
  });

  it('with manual selection only says which step was chosen, and follows the selected index it is given', () => {
    open((host) => host.manual.set(true));

    headers()[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.chosen).toEqual([2]);
    expect(headers()[0].getAttribute('aria-selected')).toBe('true');

    fixture.componentInstance.selected = 2;
    fixture.detectChanges();
    expect(headers()[2].getAttribute('aria-selected')).toBe('true');
  });

  it('marks a completed step with a check unless it is the current one, and shows its hint and the optional label', () => {
    open();
    expect(headers()[0].querySelector('val-icon')).toBeNull();
    expect(headers()[0].textContent).toContain('Completo');
    expect(headers()[1].textContent).toContain('Optional');

    headers()[2].click();
    fixture.detectChanges();
    expect(headers()[0].querySelector('val-icon')).not.toBeNull();
  });

  it('grows with the content of the step instead of cutting it', () => {
    open();
    headers()[1].click();
    fixture.detectChanges();

    const panel = root().querySelector<HTMLElement>('[role="tabpanel"]')!;
    expect(panel.getBoundingClientRect().height).toBeGreaterThanOrEqual(300);
  });

  it('without the panel is a list of steps that marks the current one', () => {
    open((host) => host.panel.set(false));

    expect(root().querySelector('[role="tablist"]')).toBeNull();
    expect(root().querySelector('[role="tabpanel"]')).toBeNull();
    expect(root().querySelector('nav')!.getAttribute('aria-label')).toBe('Pasos del pedido');
    expect(root().querySelectorAll('nav ol > li').length).toBe(3);
    expect(headers().map((header) => header.getAttribute('aria-current'))).toEqual(['step', null, null]);
    expect(headers().map((header) => header.tabIndex)).toEqual([0, 0, 0]);
    expect(root().textContent).not.toContain('Uno');
  });

  it('without the panel nor header navigation only shows the progress: nothing to press or to tab to', () => {
    open((host) => {
      host.panel.set(false);
      host.navigation.set(false);
      host.selected = 1;
    });
    const items = [...root().querySelectorAll<HTMLElement>('nav ol > li .val-stepper__step-header')];

    expect(root().querySelectorAll('button, a, [tabindex]').length).toBe(0);
    expect(items.map((item) => item.getAttribute('aria-current'))).toEqual([null, 'step', null]);
    expect(items[0].querySelector('val-icon')).not.toBeNull();
    expect(items[1].textContent).toContain('Pago');
  });
});
