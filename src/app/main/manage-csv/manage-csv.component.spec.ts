import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCsvComponent } from './manage-csv.component';

describe('ManageCsvComponent', () => {
  let component: ManageCsvComponent;
  let fixture: ComponentFixture<ManageCsvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCsvComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageCsvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
