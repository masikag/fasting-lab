import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewFast } from './new-fast';

describe('NewFast', () => {
  let component: NewFast;
  let fixture: ComponentFixture<NewFast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewFast],
    }).compileComponents();

    fixture = TestBed.createComponent(NewFast);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
