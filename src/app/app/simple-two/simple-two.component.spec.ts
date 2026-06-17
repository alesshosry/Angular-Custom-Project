import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleTwoComponent } from './simple-two.component';

describe('SimpleTwoComponent', () => {
  let component: SimpleTwoComponent;
  let fixture: ComponentFixture<SimpleTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleTwoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
