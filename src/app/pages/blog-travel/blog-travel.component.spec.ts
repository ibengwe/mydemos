import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogTravelComponent } from './blog-travel.component';

describe('BlogTravelComponent', () => {
  let component: BlogTravelComponent;
  let fixture: ComponentFixture<BlogTravelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogTravelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogTravelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
