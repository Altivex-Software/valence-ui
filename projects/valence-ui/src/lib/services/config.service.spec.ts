import { TestBed } from '@angular/core/testing';

import { ValenceConfigService } from './config.service';

describe('ValenceConfigService theme', () => {
  const root = document.documentElement;

  afterEach(() => root.classList.remove('val-theme-light', 'val-theme-dark', 'ox-light', 'ox-dark', 'val-light', 'val-dark'));

  it('leaves only the classes of the current theme', () => {
    const service = TestBed.inject(ValenceConfigService);
    TestBed.tick();

    service.updateConfig({ theme: 'dark' });
    TestBed.tick();

    expect(root.classList.contains('val-theme-dark')).toBeTrue();
    expect(root.classList.contains('ox-dark')).toBeTrue();
    expect(root.classList.contains('val-theme-light')).toBeFalse();
    expect(root.classList.contains('ox-light')).toBeFalse();
  });
});
