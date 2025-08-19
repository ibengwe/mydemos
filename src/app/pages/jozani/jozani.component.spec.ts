import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JozaniComponent } from './jozani.component';

describe('JozaniComponent', () => {
  let component: JozaniComponent;
  let fixture: ComponentFixture<JozaniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JozaniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JozaniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
