import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EndFast } from './end-fast';

describe('EndFast', () => {
  let component: EndFast;
  let fixture: ComponentFixture<EndFast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndFast],
    }).compileComponents();

    fixture = TestBed.createComponent(EndFast);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
