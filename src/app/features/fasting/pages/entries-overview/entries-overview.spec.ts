import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntriesOverview } from './entries-overview';

describe('EntriesOverview', () => {
  let component: EntriesOverview;
  let fixture: ComponentFixture<EntriesOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntriesOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(EntriesOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
