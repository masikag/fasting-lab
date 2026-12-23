import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateOverview } from './template-overview';

describe('TemplateOverview', () => {
  let component: TemplateOverview;
  let fixture: ComponentFixture<TemplateOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
