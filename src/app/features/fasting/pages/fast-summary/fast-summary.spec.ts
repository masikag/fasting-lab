import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FastSummary } from './fast-summary';

describe('FastSummary', () => {
  let component: FastSummary;
  let fixture: ComponentFixture<FastSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FastSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(FastSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
