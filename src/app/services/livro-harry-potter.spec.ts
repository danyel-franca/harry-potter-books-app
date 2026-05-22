import { TestBed } from '@angular/core/testing';

import { LivroHarryPotterService } from './livro-harry-potter';

describe('LivroHarryPotterService', () => {
  let service: LivroHarryPotterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LivroHarryPotterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
