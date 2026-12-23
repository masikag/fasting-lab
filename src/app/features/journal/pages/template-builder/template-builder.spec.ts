import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JournalBuilder } from './template-builder';

describe('JournalBuilder', () => {
  let component: JournalBuilder;
  let fixture: ComponentFixture<JournalBuilder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalBuilder],
    }).compileComponents();

    fixture = TestBed.createComponent(JournalBuilder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
