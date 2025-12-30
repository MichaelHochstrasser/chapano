import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuchungListComponent } from './buchung-list.component';

describe('BuchungListComponent', () => {
  let component: BuchungListComponent;
  let fixture: ComponentFixture<BuchungListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuchungListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BuchungListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
