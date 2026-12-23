import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActiveFast } from './active-fast';

describe('ActiveFast', () => {
  let component: ActiveFast;
  let fixture: ComponentFixture<ActiveFast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveFast],
    }).compileComponents();

    fixture = TestBed.createComponent(ActiveFast);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
