import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TooltipDirective } from './tooltip.directive';

@Component({
  standalone: true,
  imports: [TooltipDirective],
  template: `<button valTooltip="Editar">Editar</button>`
})
class HostComponent {}

describe('TooltipDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let button: HTMLButtonElement;

  const tooltips = () => document.querySelectorAll('val-tooltip-view');
  const fire = (type: string, init?: EventInit) =>
    button.dispatchEvent(new Event(type, { bubbles: true, ...init }));

  beforeEach(() => {
    document.dispatchEvent(new Event('pointerdown'));
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button');
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('shows on mouseenter and hides on mouseleave', () => {
    fire('mouseenter');
    expect(tooltips().length).toBe(1);

    fire('mouseleave');
    expect(tooltips().length).toBe(0);
  });

  it('hides when the element is clicked, because the mouse may never leave', () => {
    fire('mouseenter');

    button.click();

    expect(tooltips().length).toBe(0);
  });

  it('hides when the element loses focus', () => {
    fire('mouseenter');

    fire('focusout');

    expect(tooltips().length).toBe(0);
  });

  it('hides on Escape', () => {
    fire('mouseenter');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(tooltips().length).toBe(0);
  });

  it('keeps a single tooltip when the pointer enters twice', () => {
    fire('mouseenter');
    fire('mouseenter');

    expect(tooltips().length).toBe(1);

    fire('mouseleave');
    expect(tooltips().length).toBe(0);
  });

  it('does not show when focus returns by script, as after closing a drawer', () => {
    button.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));

    expect(tooltips().length).toBe(0);
  });

  it('shows on keyboard focus', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));

    button.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));

    expect(tooltips().length).toBe(1);
  });

  it('removes the tooltip when the element is destroyed while it is open', () => {
    fire('mouseenter');

    fixture.destroy();

    expect(tooltips().length).toBe(0);
  });
});
