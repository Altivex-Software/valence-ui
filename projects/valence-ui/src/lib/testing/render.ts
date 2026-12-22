import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

/** Renders a component attached to the document, without animations. */
export function render<T>(component: Type<T>, inputs: Record<string, unknown> = {}): ComponentFixture<T> {
  // A spec may render several components: only the first call can still configure the module.
  try {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
  } catch {}
  const fixture = TestBed.createComponent(component);
  Object.entries(inputs).forEach(([name, value]) => fixture.componentRef.setInput(name, value));
  fixture.detectChanges();
  return fixture;
}

/** Computed style of the first element that matches, with transitions off so it shows its final value. */
export function styleOf(root: ParentNode, selector: string): CSSStyleDeclaration {
  const element = root.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`No element matches ${selector}`);
  element.style.transition = 'none';
  return getComputedStyle(element);
}
