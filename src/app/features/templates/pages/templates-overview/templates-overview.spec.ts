import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplatesOverview } from './templates-overview';

describe('TemplatesOverview', () => {
  let component: TemplatesOverview;
  let fixture: ComponentFixture<TemplatesOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplatesOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplatesOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
