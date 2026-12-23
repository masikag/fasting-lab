import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateNew } from './template-new';

describe('TemplateNew', () => {
  let component: TemplateNew;
  let fixture: ComponentFixture<TemplateNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateNew],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
