import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reactiveexample1Component } from './reactiveexample1-component';

describe('Reactiveexample1Component', () => {
  let component: Reactiveexample1Component;
  let fixture: ComponentFixture<Reactiveexample1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reactiveexample1Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Reactiveexample1Component);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
