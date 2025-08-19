import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StonetownComponent } from './stonetown.component';

describe('StonetownComponent', () => {
  let component: StonetownComponent;
  let fixture: ComponentFixture<StonetownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StonetownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StonetownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
