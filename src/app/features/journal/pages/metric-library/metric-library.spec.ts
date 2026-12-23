import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MetricLibrary } from './metric-library';

describe('MetricLibrary', () => {
  let component: MetricLibrary;
  let fixture: ComponentFixture<MetricLibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetricLibrary],
    }).compileComponents();

    fixture = TestBed.createComponent(MetricLibrary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
