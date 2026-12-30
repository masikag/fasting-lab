import { TestBed } from '@angular/core/testing';
import { Fasting } from './fasting';

describe('Fasting', () => {
  let service: Fasting;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Fasting);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
