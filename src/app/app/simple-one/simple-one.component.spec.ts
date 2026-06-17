import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleOneComponent } from './simple-one.component';

describe('SimpleOneComponent', () => {
  let component: SimpleOneComponent;
  let fixture: ComponentFixture<SimpleOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleOneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
