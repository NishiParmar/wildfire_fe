import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerFactorAnalysisComponent } from './per-factor-analysis.component';

describe('PerFactorAnalysisComponent', () => {
  let component: PerFactorAnalysisComponent;
  let fixture: ComponentFixture<PerFactorAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerFactorAnalysisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerFactorAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
